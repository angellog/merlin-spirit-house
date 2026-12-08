#!/usr/bin/env node
/**
 * Mint a signed payment link, after a price has been agreed in conversation.
 *
 *   node scripts/payment-link.mjs 450 "Curse removal, staged over three weeks"
 *   node scripts/payment-link.mjs 97 "Basic ritual" --ref ACDE-FGHJ
 *
 * The signature is what stops the person you send it to editing the amount
 * before paying. It is made with PAYMENT_LINK_SECRET, which must be the same
 * value the website runs with, and must never be committed or sent to
 * anyone.
 *
 * Prints the link and the reference. Paste the link into WhatsApp; the page
 * tells the payer to put the reference in the PayPal note, which is the only
 * way a PayPal.me payment can be matched back to a conversation.
 */
import { createHmac } from "node:crypto";

const ALPHABET = "ACDEFGHJKLMNPQRTUVWXY23469";
const REFERENCE = new RegExp(`^[${ALPHABET}]{4}-[${ALPHABET}]{4}$`);
const TRAILING_SLASHES = new RegExp("/+$");

function die(message) {
  console.error(`\n  ${message}\n`);
  process.exit(1);
}

function makeReference() {
  const block = () =>
    Array.from({ length: 4 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");
  return `${block()}-${block()}`;
}

const argv = process.argv.slice(2);
if (argv.length === 0 || argv.includes("--help") || argv.includes("-h")) {
  console.log(`
  Usage: node scripts/payment-link.mjs <amount> <what it is for> [--ref CODE] [--base URL]

    amount          a figure already agreed, e.g. 450 or 450.50
    what it is for  shown to the payer, max 120 characters, in quotes
    --ref           reuse an existing reference instead of making one
    --base          site URL (default $NEXT_PUBLIC_SITE_URL or the live site)

  Needs PAYMENT_LINK_SECRET set to the same value the website uses.
`);
  process.exit(0);
}

const flags = {};
const positional = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith("--")) flags[argv[i].slice(2)] = argv[++i];
  else positional.push(argv[i]);
}

const [rawAmount, description] = positional;

const secret = process.env.PAYMENT_LINK_SECRET;
if (!secret) die("PAYMENT_LINK_SECRET is not set. It must match the value the website runs with.");
if (secret.length < 32) die("PAYMENT_LINK_SECRET is too short to be a secret. Use at least 32 random characters.");

if (!/^\d{1,5}(\.\d{1,2})?$/.test(rawAmount ?? "")) {
  die(`"${rawAmount}" is not an amount. Use a figure like 450 or 450.50.`);
}
const amount = Math.round(Number(rawAmount) * 100) / 100;
if (amount < 1 || amount > 10000) {
  die(`${amount} is outside the range this site will accept (1 to 10000).`);
}

if (!description) {
  die("Say what the payment is for — the payer sees it, and it is what they check the amount against.");
}
if (description.length > 120) {
  die(`That description is ${description.length} characters; the limit is 120.`);
}

const reference = flags.ref ?? makeReference();
if (!REFERENCE.test(reference)) {
  die(`"${reference}" is not a valid reference. Leave --ref off and one will be made.`);
}

const format = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
const signature = createHmac("sha256", secret)
  .update([format(amount), reference, description].join("\u0000"))
  .digest("base64url");

const rawBase = flags.base ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://merlinspirithouse.com";
const base = rawBase.replace(TRAILING_SLASHES, "");
const url = new URL(`${base}/pay/`);
url.searchParams.set("amount", format(amount));
url.searchParams.set("ref", reference);
url.searchParams.set("for", description);
url.searchParams.set("sig", signature);

console.log(`
  Amount      $${format(amount)}
  For         ${description}
  Reference   ${reference}

  Send this link:

  ${url.toString()}

  The reference is how you will recognise the payment when it lands. PayPal
  tells you a name and an amount and nothing else, so note it against this
  conversation now.
`);
