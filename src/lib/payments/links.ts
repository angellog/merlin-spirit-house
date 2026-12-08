/**
 * Payment links.
 *
 * The practice has a personal PayPal account, which means no Checkout API:
 * there is no server-side order to create, no capture, and no webhook. All
 * this code can honestly do is build a correct PayPal.me URL and make sure
 * the amount on it is one the practice actually set.
 *
 * That last part is the whole reason this file exists. A link of the form
 * /pay/?amount=450 can be edited by anyone who receives it, so a custom
 * amount is only accepted when it carries a signature made with a secret
 * that never leaves the server. Standard tiers need no signature, because
 * the server reads their figures from content/knowledge/knowledge.json
 * rather than from the URL.
 *
 * Nothing here talks to PayPal, so it is all pure and all tested.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

import { pricing } from "../gate/knowledge";

export const CURRENCY = pricing.currency;

export interface Tier {
  /** URL-safe id, e.g. "basic-ritual". */
  slug: string;
  name: string;
  /** The lowest the practice will quote for this tier, in whole currency units. */
  floor: number;
}

/** The tiers that have a figure. "Free" and "Custom quote" cannot be paid for from a link. */
export const TIERS: Tier[] = pricing.tiers
  .filter((tier): tier is typeof tier & { floor: number } => typeof tier.floor === "number")
  .map((tier) => ({ slug: slugify(tier.name), name: tier.name, floor: tier.floor }));

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function tierBySlug(slug: string | undefined): Tier | undefined {
  if (!slug) return undefined;
  return TIERS.find((tier) => tier.slug === slug);
}

/**
 * Amounts are whole or two-decimal currency units, between the cheapest tier
 * floor and a ceiling that exists only to catch a mistyped link. Nobody is
 * paying five figures for this work, and a link that says they are is a
 * typo or an attack.
 */
export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 10_000;

export function parseAmount(raw: string | undefined): number | undefined {
  if (typeof raw !== "string" || !/^\d{1,5}(\.\d{1,2})?$/.test(raw)) return undefined;
  const value = Number(raw);
  if (!Number.isFinite(value)) return undefined;
  if (value < MIN_AMOUNT || value > MAX_AMOUNT) return undefined;
  // Avoid float drift: 97.1 must stay 97.10, never 97.09999.
  return Math.round(value * 100) / 100;
}

/** PayPal.me shows two decimals or none; it rejects "97.1". */
export function formatAmount(amount: number): string {
  return Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
}

/**
 * A reference the payer types into the PayPal note so a payment can be
 * matched to a conversation. PayPal.me carries no metadata of its own, so
 * this is the only thread between the two, which is why the page makes so
 * much of it. No ambiguous characters: no O/0, no I/1.
 */
const ALPHABET = "ACDEFGHJKLMNPQRTUVWXY23469";

/** Built from ALPHABET so the two can never drift apart. */
const REFERENCE = new RegExp(`^[${ALPHABET}]{4}-[${ALPHABET}]{4}$`);

export function isReference(value: string | undefined): value is string {
  return typeof value === "string" && REFERENCE.test(value);
}

export function makeReference(random: () => number = Math.random): string {
  const pick = () => ALPHABET[Math.floor(random() * ALPHABET.length)] ?? ALPHABET[0];
  const block = () => Array.from({ length: 4 }, pick).join("");
  return `${block()}-${block()}`;
}

/**
 * The PayPal.me URL. The amount goes in the path with its currency code
 * appended — PayPal's own documented form, e.g. paypal.me/name/25USD. There
 * is no parameter for a note or a reference, which is the format's main
 * limitation and the reason the page asks the payer to add one by hand.
 */
export function paypalMeUrl(handle: string, amount: number, currency = CURRENCY): string {
  const clean = handle
    .trim()
    .replace(/^@/, "")
    // People paste all of these: with scheme, without, with www, with the
    // newer /paypalme/ path, and with a trailing slash.
    .replace(/^(?:https?:\/\/)?(?:www\.)?paypal\.me\//i, "")
    .replace(/^(?:https?:\/\/)?(?:www\.)?paypal\.com\/paypalme\//i, "")
    .replace(/\/+$/, "");
  if (!/^[A-Za-z0-9]{1,20}$/.test(clean)) {
    throw new Error(`not a usable PayPal.me handle: ${handle}`);
  }
  return `https://www.paypal.com/paypalme/${clean}/${formatAmount(amount)}${currency}`;
}

/* ------------------------------------------------------------------ *
 * Signing
 * ------------------------------------------------------------------ */

export interface CustomLink {
  amount: number;
  reference: string;
  /** What the payment is for, as the practice described it. Shown to the payer. */
  description: string;
}

/**
 * The signed payload is every field that must not change: if any of them is
 * edited the signature stops matching. Joined with a character that cannot
 * appear in the fields themselves, so "1|0" and "10|" cannot be confused.
 */
function payload(link: CustomLink): string {
  return [formatAmount(link.amount), link.reference, link.description].join("\u0000");
}

export function sign(link: CustomLink, secret: string): string {
  if (!secret) throw new Error("a signing secret is required");
  return createHmac("sha256", secret).update(payload(link)).digest("base64url");
}

export function verify(link: CustomLink, signature: string, secret: string): boolean {
  if (!secret || !signature) return false;
  const expected = Buffer.from(sign(link, secret));
  const given = Buffer.from(signature);
  // timingSafeEqual throws on a length mismatch, which is itself a leak of
  // nothing useful but an exception we would rather not raise.
  if (expected.length !== given.length) return false;
  return timingSafeEqual(expected, given);
}

export type Resolution =
  | { kind: "tier"; amount: number; description: string; reference?: string }
  | { kind: "custom"; amount: number; description: string; reference: string }
  | { kind: "none" }
  | { kind: "refused"; why: string };

/**
 * Works out what, if anything, this URL is asking someone to pay.
 *
 * Order matters. A signed custom link wins; a tier is read from the
 * practice's own data; an unsigned custom amount is refused loudly rather
 * than quietly ignored, because a payer who followed a tampered link should
 * be told, not shown a different figure.
 */
export function resolve(
  params: Record<string, string | undefined>,
  secret: string | undefined,
): Resolution {
  const { tier, amount, ref, for: description, sig } = params;

  if (amount !== undefined || sig !== undefined) {
    const parsed = parseAmount(amount);
    if (parsed === undefined) return { kind: "refused", why: "that amount is not a figure this practice would quote" };
    if (!isReference(ref)) return { kind: "refused", why: "that link is missing its reference" };
    if (!description || description.length > 120) {
      return { kind: "refused", why: "that link does not say what it is for" };
    }
    if (!secret) return { kind: "refused", why: "this site is not set up to accept custom payment links" };
    if (!sig || !verify({ amount: parsed, reference: ref, description }, sig, secret)) {
      return { kind: "refused", why: "that link has been changed since it was made" };
    }
    return { kind: "custom", amount: parsed, description, reference: ref };
  }

  const found = tierBySlug(tier);
  if (found) {
    return {
      kind: "tier",
      amount: found.floor,
      description: found.name,
      reference: isReference(ref) ? ref : undefined,
    };
  }

  return { kind: "none" };
}
