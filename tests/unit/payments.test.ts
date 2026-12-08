import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  CURRENCY,
  MAX_AMOUNT,
  TIERS,
  formatAmount,
  isReference,
  makeReference,
  parseAmount,
  paypalMeUrl,
  resolve,
  sign,
  tierBySlug,
  verify,
} from "../../src/lib/payments/links";

const SECRET = "a-test-secret-that-is-long-enough";

describe("amounts", () => {
  it("accepts whole and two-decimal figures", () => {
    assert.equal(parseAmount("97"), 97);
    assert.equal(parseAmount("297.50"), 297.5);
    assert.equal(parseAmount("1"), 1);
  });

  it("refuses anything that is not a plain figure", () => {
    for (const bad of ["", "abc", "-97", "97.999", "1e3", " 97", "97 ", "97,50", "Infinity", "0"]) {
      assert.equal(parseAmount(bad), undefined, `accepted ${JSON.stringify(bad)}`);
    }
  });

  it("refuses a figure nobody would be quoted", () => {
    assert.equal(parseAmount(String(MAX_AMOUNT + 1)), undefined);
    assert.equal(parseAmount("99999"), undefined);
  });

  it("does not drift", () => {
    // 97.1 * 100 is 9710.000000000002 in binary floating point.
    assert.equal(parseAmount("97.10"), 97.1);
    assert.equal(formatAmount(parseAmount("97.10")!), "97.10");
  });

  it("formats the way PayPal.me needs", () => {
    assert.equal(formatAmount(97), "97");
    assert.equal(formatAmount(97.5), "97.50");
    assert.equal(formatAmount(97.05), "97.05");
  });
});

describe("references", () => {
  it("makes one in the documented shape", () => {
    const ref = makeReference(() => 0.5);
    assert.ok(isReference(ref), ref);
    assert.match(ref, /^[A-Z0-9]{4}-[A-Z0-9]{4}$/);
  });

  it("never uses a character that can be misread aloud or by hand", () => {
    let seen = "";
    for (let i = 0; i < 400; i++) seen += makeReference();
    for (const confusable of ["O", "0", "I", "1", "S", "5", "B", "8"]) {
      assert.ok(!seen.includes(confusable), `reference alphabet contains ${confusable}`);
    }
  });

  it("rejects anything else", () => {
    for (const bad of ["", "ABCD", "ABCD-EFG", "abcd-efgh", "ABCD-EFGH-IJKL", "AB0D-EFGH"]) {
      assert.equal(isReference(bad), false, `accepted ${bad}`);
    }
  });
});

describe("the PayPal.me URL", () => {
  it("is built in PayPal's documented form", () => {
    assert.equal(paypalMeUrl("merlinspirithouse", 97), "https://www.paypal.com/paypalme/merlinspirithouse/97USD");
  });

  it("always names the currency, so the payer's default cannot change the price", () => {
    assert.ok(paypalMeUrl("x", 97).endsWith(`97${CURRENCY}`));
  });

  it("tolerates the forms a person actually pastes", () => {
    for (const handle of ["name", "@name", "paypal.me/name", "https://paypal.me/name", "https://www.paypal.me/name/"]) {
      assert.equal(paypalMeUrl(handle, 50), "https://www.paypal.com/paypalme/name/50USD", handle);
    }
  });

  it("refuses a handle that is not one", () => {
    for (const bad of ["", "has space", "has/slash", "a".repeat(21), "javascript:alert(1)"]) {
      assert.throws(() => paypalMeUrl(bad, 50), /PayPal\.me handle/, `accepted ${bad}`);
    }
  });
});

describe("signing", () => {
  const link = { amount: 450, reference: "ACDE-FGHJ", description: "Curse removal, staged" };

  it("verifies what it signed", () => {
    assert.ok(verify(link, sign(link, SECRET), SECRET));
  });

  it("fails when the amount is edited", () => {
    const sig = sign(link, SECRET);
    assert.equal(verify({ ...link, amount: 1 }, sig, SECRET), false);
  });

  it("fails when the reference or the description is edited", () => {
    const sig = sign(link, SECRET);
    assert.equal(verify({ ...link, reference: "ACDE-FGHK" }, sig, SECRET), false);
    assert.equal(verify({ ...link, description: "Curse removal, staged " }, sig, SECRET), false);
  });

  it("fails under a different secret", () => {
    assert.equal(verify(link, sign(link, SECRET), "another-secret"), false);
  });

  it("fails on an empty or absent signature", () => {
    assert.equal(verify(link, "", SECRET), false);
    assert.equal(verify(link, "not-a-signature", SECRET), false);
  });

  it("cannot be fooled by moving a character across a field boundary", () => {
    // Without a separator that cannot occur in the fields, "10" + "0" and
    // "1" + "00" would hash identically.
    const a = { amount: 10, reference: "ACDE-FGHJ", description: "0" };
    const b = { amount: 1, reference: "ACDE-FGHJ", description: "00" };
    assert.notEqual(sign(a, SECRET), sign(b, SECRET));
  });
});

describe("tiers come from the practice's own data", () => {
  it("exposes the two with a figure, and not the two without", () => {
    const names = TIERS.map((t) => t.name);
    assert.ok(names.includes("Basic Ritual"));
    assert.ok(names.includes("Full Spiritual Work"));
    assert.ok(!names.includes("Starter Consultation"), "the free tier is not payable");
    assert.ok(!names.includes("Deep Ancestral Work"), "a custom quote has no figure to pay");
  });

  it("uses the floor the pricing page shows", () => {
    assert.equal(tierBySlug("basic-ritual")?.floor, 97);
    assert.equal(tierBySlug("full-spiritual-work")?.floor, 297);
  });

  it("has no tier for an unknown slug", () => {
    assert.equal(tierBySlug("free-money"), undefined);
    assert.equal(tierBySlug(undefined), undefined);
  });
});

describe("resolving a link", () => {
  const signed = (over: Partial<{ amount: number; ref: string; for: string }> = {}) => {
    const link = { amount: 450, reference: "ACDE-FGHJ", description: "Curse removal, staged", ...{} };
    const sig = sign(link, SECRET);
    return {
      amount: String(over.amount ?? link.amount),
      ref: over.ref ?? link.reference,
      for: over.for ?? link.description,
      sig,
    };
  };

  it("resolves a tier without needing a signature", () => {
    const r = resolve({ tier: "basic-ritual" }, SECRET);
    assert.equal(r.kind, "tier");
    assert.equal(r.kind === "tier" && r.amount, 97);
  });

  it("resolves a tier even with no secret configured", () => {
    assert.equal(resolve({ tier: "basic-ritual" }, undefined).kind, "tier");
  });

  it("resolves a correctly signed custom amount", () => {
    const r = resolve(signed(), SECRET);
    assert.equal(r.kind, "custom");
    assert.equal(r.kind === "custom" && r.amount, 450);
    assert.equal(r.kind === "custom" && r.reference, "ACDE-FGHJ");
  });

  it("REFUSES a custom amount that was edited in the URL", () => {
    const r = resolve(signed({ amount: 1 }), SECRET);
    assert.equal(r.kind, "refused");
    assert.match(r.kind === "refused" ? r.why : "", /changed since it was made/);
  });

  it("refuses a custom amount with no signature at all", () => {
    const r = resolve({ amount: "450", ref: "ACDE-FGHJ", for: "Work" }, SECRET);
    assert.equal(r.kind, "refused");
  });

  it("refuses a signature with no amount", () => {
    assert.equal(resolve({ sig: "anything" }, SECRET).kind, "refused");
  });

  it("refuses a custom link when the site has no secret configured", () => {
    const r = resolve(signed(), undefined);
    assert.equal(r.kind, "refused");
    assert.match(r.kind === "refused" ? r.why : "", /not set up/);
  });

  it("refuses a description long enough to be an injection attempt", () => {
    const r = resolve(signed({ for: "x".repeat(200) }), SECRET);
    assert.equal(r.kind, "refused");
  });

  it("asks for nothing when the URL asks for nothing", () => {
    assert.equal(resolve({}, SECRET).kind, "none");
    assert.equal(resolve({ tier: "nonsense" }, SECRET).kind, "none");
  });

  it("never lets a tampered link fall back to a tier figure", () => {
    // The dangerous failure: a payer follows a doctored link and is quietly
    // shown $97 instead of being told the link is bad.
    const r = resolve({ ...signed({ amount: 1 }), tier: "basic-ritual" }, SECRET);
    assert.equal(r.kind, "refused");
  });
});
