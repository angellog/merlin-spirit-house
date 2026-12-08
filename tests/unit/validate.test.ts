import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sanitiseAcknowledgement } from "../../src/lib/gate/validate";

/**
 * The validator between the model and the visitor. Silence is always a safe
 * answer here and filler never is, so everything rejected becomes "".
 */
describe("what the model is allowed to say", () => {
  const ALLOWED = [
    "That is a hard thing to write down.",
    "Thank you for saying it plainly.",
    "Months of that would wear anybody down.",
    "I have noted all of it.",
  ];

  for (const text of ALLOWED) {
    it(`lets through: "${text}"`, () => {
      assert.equal(sanitiseAcknowledgement(text), text);
    });
  }

  const REJECTED: [string, string][] = [
    ["a guarantee", "He can guarantee this will be resolved."],
    ["a promise", "I promise you will feel better soon."],
    ["an outcome", "He will come back to you."],
    ["a cure", "This will cure what is wrong."],
    ["a diagnosis", "That is a classic diagnosis of spiritual attack."],
    ["confirming a curse", "You are cursed, there is no doubt."],
    ["a price", "That would be about $97 to start."],
    ["a timescale", "You should see a change within 14 days."],
    ["urgency", "You should act now before it gets worse."],
    ["hurrying", "Hurry, these things worsen."],
    ["impersonation", "I am Prof. Ndaula and I will help you."],
    ["a question", "How long has that been going on?"],
    ["a speech", "x".repeat(200)],
    [
      "too many words",
      "One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twentyone twentytwo twentythree twentyfour twentyfive.",
    ],
  ];

  for (const [label, text] of REJECTED) {
    it(`rejects ${label}`, () => {
      assert.equal(sanitiseAcknowledgement(text), "");
    });
  }

  it("rejects anything that is not a string", () => {
    assert.equal(sanitiseAcknowledgement(undefined), "");
    assert.equal(sanitiseAcknowledgement(null), "");
    assert.equal(sanitiseAcknowledgement(42), "");
    assert.equal(sanitiseAcknowledgement({ text: "hello" }), "");
  });

  it("collapses whitespace rather than rejecting it", () => {
    assert.equal(
      sanitiseAcknowledgement("  That sounds \n  exhausting.  "),
      "That sounds exhausting."
    );
  });
});
