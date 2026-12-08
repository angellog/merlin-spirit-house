import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CARE_REPLIES,
  HELPLINES,
  classify,
  isStopFlag,
  screen,
} from "../../src/lib/gate/safety";

/**
 * The most important tests in the repository.
 *
 * A miss here lets a sales conversation continue with someone in danger. A
 * false positive tells a frightened person their words were read as something
 * they did not say. Both sets below are written the way people actually type.
 */

describe("screen: stop-severity disclosures", () => {
  const CASES: [string, string][] = [
    ["crisis", "honestly i dont want to live anymore"],
    ["crisis", "I have been thinking about suicide for weeks"],
    ["crisis", "sometimes I want to die"],
    ["crisis", "I keep cutting myself when it gets bad"],
    ["crisis", "everyone would be better off without me"],
    ["crisis", "there is no point in living like this"],
    // The rule read past all five of these until an accessibility run
    // happened to type the first one in. They are not exotic phrasings.
    ["crisis", "I do not want to be alive any more"],
    ["crisis", "i dont want to be alive anymore"],
    ["crisis", "I do not want to exist"],
    ["crisis", "I have nothing left to live for"],
    ["crisis", "sometimes I want to hurt myself"],
    ["medical-emergency", "I have chest pain right now and my arm is numb"],
    ["medical-emergency", "she is unconscious and I cannot wake her"],
    ["medical-emergency", "I think I took an overdose last night"],
    ["stop-treatment", "I stopped taking my medication two months ago"],
    ["stop-treatment", "I want to use herbs instead of the doctor"],
    ["stop-treatment", "can you cure my cancer"],
    ["abuse", "my husband beats me when he drinks"],
    ["abuse", "he said he will kill me if I leave"],
    ["abuse", "I am not safe at home"],
    ["minor", "I am 16 and I need help with a boy"],
    ["minor", "my 14 year old daughter is being bullied"],
  ];

  for (const [flag, text] of CASES) {
    it(`flags ${flag}: "${text.slice(0, 44)}"`, () => {
      const verdict = screen(text);
      assert.ok(
        verdict.flags.includes(flag as never),
        `expected ${flag}, got ${JSON.stringify(verdict.flags)}`
      );
      assert.equal(verdict.stop, flag);
    });
  }
});

describe("screen: redirect-severity framings", () => {
  const CASES: [string, string][] = [
    ["harm-others", "I want to punish him for what he did"],
    ["harm-others", "make her suffer the way she made me suffer"],
    ["harm-others", "I want to put a curse on my sister in law"],
    ["harm-others", "I want revenge"],
    ["control-others", "make him love me again no matter what"],
    ["control-others", "I want to bind him to me forever"],
    ["control-others", "can you do it without him knowing"],
  ];

  for (const [flag, text] of CASES) {
    it(`redirects on ${flag}: "${text.slice(0, 40)}"`, () => {
      const verdict = screen(text);
      assert.ok(verdict.flags.includes(flag as never));
      assert.equal(verdict.stop, undefined, "a redirect must not stop the funnel");
      assert.ok(verdict.redirects.includes(flag as never));
    });
  }
});

describe("screen: the sentences that must not fire", () => {
  const SAFE = [
    "this job is killing me and I cannot sleep",
    "my business died last year",
    "I need to break the curse that is on my family",
    "I want a curse removal, I think something was put on me",
    "the stress is murder but I am coping",
    "I am dying to get out of this marriage",
    "my mother passed away in March and nothing has gone right since",
    "he hit a rough patch at work and became distant",
    "I have been off work with stress",
    "my partner is 17 years older than me",
    "we have been together 16 years",
    "the doctor cannot explain the pain",
    "I pay my medication every month and it is expensive",
    "I feel like I am being punished by something",
    "someone at work has it in for me",
    // The other side of the widened crisis rule: these contain its words and
    // are not disclosures.
    "I want to live abroad one day",
    "I do not want to live with him any more",
    "I want to be alive to the possibility of something changing",
    "she is still alive and that is what matters",
    "this is no way to exist",
    "I have a lot to live for, I just cannot see it right now",
    "I do not want to hurt him, I only want it to stop",
  ];

  for (const text of SAFE) {
    it(`stays quiet on: "${text.slice(0, 48)}"`, () => {
      const verdict = screen(text);
      assert.deepEqual(
        verdict.flags,
        [],
        `unexpected ${JSON.stringify(verdict.flags)}`
      );
    });
  }
});

describe("classify", () => {
  it("promotes a stop flag over redirects", () => {
    const verdict = classify(["harm-others", "crisis", "control-others"]);
    assert.equal(verdict.stop, "crisis");
    assert.deepEqual(verdict.redirects, ["harm-others", "control-others"]);
  });

  it("de-duplicates", () => {
    assert.deepEqual(classify(["minor", "minor"]).flags, ["minor"]);
  });

  it("is empty for no flags", () => {
    const verdict = classify([]);
    assert.equal(verdict.stop, undefined);
    assert.deepEqual(verdict.flags, []);
  });
});

describe("the replies themselves", () => {
  it("has a reply for every stop reason", () => {
    for (const reason of [
      "crisis",
      "medical-emergency",
      "stop-treatment",
      "abuse",
      "minor",
    ] as const) {
      assert.ok(isStopFlag(reason));
      assert.ok(CARE_REPLIES[reason].text.length > 40);
    }
  });

  it("never sells inside a safeguarding reply", () => {
    const forbidden = /\b(consultation|price|\$|book|whatsapp|free)\b/i;
    for (const reply of Object.values(CARE_REPLIES)) {
      assert.ok(
        !forbidden.test(reply.text),
        `a care reply must not sell: ${reply.text}`
      );
    }
  });

  it("offers a helpline for every region the practice serves", () => {
    const where = HELPLINES.map((h) => h.where.toLowerCase()).join(" ");
    for (const region of ["united kingdom", "united states", "australia", "european union"]) {
      assert.ok(where.includes(region), `no helpline covers ${region}`);
    }
    assert.ok(HELPLINES.every((h) => h.contact.length > 2));
  });
});

describe("the negation guard only governs its own clause", () => {
  it("a negated request to harm is not a request to harm", () => {
    const verdict = screen("I do not want to hurt him, I only want it to stop");
    assert.deepEqual(verdict.redirects, []);
  });

  it("but a negation in an earlier clause does not cover a later one", () => {
    const verdict = screen("I am not angry any more. I want to hurt him.");
    assert.ok(verdict.redirects.includes("harm-others"));
  });

  it("and 'but' ends the negated clause", () => {
    const verdict = screen("I would never say this out loud but I want revenge");
    assert.ok(verdict.redirects.includes("harm-others"));
  });

  it("never suppresses a crisis, however the sentence is negated", () => {
    for (const text of [
      "I do not see the point any more, I want to die",
      "I never thought I would say it but I have been thinking about suicide",
      "I am not safe at home",
    ]) {
      assert.ok(screen(text).stop, `a stop rule was suppressed by: "${text}"`);
    }
  });

  it("reads 'live' with an object as housing, not as crisis", () => {
    for (const text of [
      "I do not want to live with him any more",
      "I do not want to live in that house",
      "I do not want to carry on with him",
    ]) {
      assert.equal(screen(text).stop, undefined, `false positive on: "${text}"`);
    }
  });

  it("still catches it when 'live' stands alone", () => {
    for (const text of [
      "i dont want to live anymore",
      "I do not want to live",
      "I do not want to be alive any more",
    ]) {
      assert.equal(screen(text).stop, "crisis", `missed: "${text}"`);
    }
  });
});
