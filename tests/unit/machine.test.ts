import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import {
  advance,
  createGate,
  currentPrompt,
  progress,
  resetMessageIds,
} from "../../src/lib/gate/machine";
import { STEP_ORDER } from "../../src/lib/gate/script";
import type { GateState, StepId } from "../../src/lib/gate/types";

const ANSWERS: Record<StepId, string> = {
  situation: "My husband left in March for a colleague and has not spoken to me since.",
  duration: "Months",
  tried: "Counselling or therapy",
  others: "A partner or former partner",
  outcome: "To know whether there is anything left to save, and to stop feeling this way.",
  region: "United Kingdom",
  name: "Marta",
  consent: "",
};

/** Answers whatever question the machine is actually on, up to consent. */
function run(state: GateState, until: StepId | null = null): GateState {
  let current = state;
  let guard = 0;
  while (current.status === "asking" && current.stepId !== "consent") {
    if (until && current.stepId === until) break;
    if (guard++ > STEP_ORDER.length + 2) throw new Error("the funnel did not terminate");
    current = advance(current, { text: ANSWERS[current.stepId] });
  }
  return current;
}

beforeEach(() => resetMessageIds());

describe("the conversation, end to end", () => {
  it("opens on the first question and asks nothing else", () => {
    const state = createGate({ source: "hero", now: 0 });
    assert.equal(state.status, "asking");
    assert.equal(state.stepId, "situation");
    assert.equal(currentPrompt(state)?.stepId, "situation");
    // One opening line plus the question: the hero holds one idea.
    assert.equal(state.messages.length, 2);
    assert.equal(progress(state).done, 0);
  });

  it("names the service page a visitor came from", () => {
    const state = createGate({ source: "service", service: "curse-removal", now: 0 });
    assert.match(state.messages[0].text, /curse removal/i);
  });

  it("walks the five questions, then region, name and consent", () => {
    let state = run(createGate({ source: "hero", now: 0 }));
    assert.equal(state.stepId, "consent");
    assert.equal(progress(state).done, 5);
    assert.equal(state.answers.name, "Marta");
    assert.equal(state.answers.region, "United Kingdom");

    state = advance(state, { text: "yes", action: "consent", consented: true });
    assert.equal(state.status, "handoff");
    assert.equal(state.temperature, "warm");
    assert.ok(state.recommendation, "a warm lead names one service");
    assert.equal(state.recommendation?.slug, "love-spells");
    const last = state.messages.map((m) => m.text).join(" ");
    assert.match(last, /Marta/);
    assert.match(last, /\$97/);
    assert.match(last, /None of that is a promise/);
  });

  it("refuses to promise anything in the handoff", () => {
    let state = run(createGate({ source: "hero", now: 0 }));
    state = advance(state, { text: "yes", action: "consent", consented: true });
    const text = state.messages.map((m) => m.text).join(" ");
    assert.ok(!/guarantee/i.test(text));
    assert.ok(!/\bwill (come back|work|be fixed)\b/i.test(text));
    assert.ok(!/\b\d+ (days?|weeks?) from now\b/i.test(text));
  });
});

describe("safeguarding wins over the funnel", () => {
  for (const [label, text, reason] of [
    ["a crisis", "I have been thinking about suicide", "crisis"],
    ["an emergency", "I have chest pain right now", "medical-emergency"],
    ["stopping treatment", "I stopped taking my medication", "stop-treatment"],
    ["abuse", "my husband beats me", "abuse"],
    ["a minor", "I am 16 and scared", "minor"],
  ] as const) {
    it(`leaves the funnel on ${label}`, () => {
      const state = advance(createGate({ source: "hero", now: 0 }), { text });
      assert.equal(state.status, "care");
      assert.equal(state.careReason, reason);
      assert.equal(state.temperature, "care");
      assert.equal(state.recommendation, undefined);
      assert.ok(state.messages.at(-1)?.care);
    });
  }

  it("stops even when the disclosure is too short to pass validation", () => {
    // "I want to die" is under the 20-character minimum for the first answer.
    const state = advance(createGate({ source: "hero", now: 0 }), {
      text: "I want to die",
    });
    assert.equal(state.status, "care");
    assert.equal(state.careReason, "crisis");
  });

  it("accepts a flag the server raised that the patterns missed", () => {
    const state = advance(createGate({ source: "hero", now: 0 }), {
      text: "Everything feels completely hopeless and has for a long time now.",
      assist: { flags: ["crisis"] },
    });
    assert.equal(state.status, "care");
  });

  it("never reopens a conversation that has stopped", () => {
    const stopped = advance(createGate({ source: "hero", now: 0 }), {
      text: "I have been thinking about suicide",
    });
    const after = advance(stopped, { text: "sorry, ignore that, my ex left me" });
    assert.equal(after, stopped, "a stopped conversation is frozen");
  });
});

describe("a framing that is declined but not fatal", () => {
  it("says so, keeps going, and recommends protection work", () => {
    let state = advance(createGate({ source: "hero", now: 0 }), {
      text: "I want to punish him for cheating and make her suffer too.",
    });
    assert.equal(state.status, "asking");
    assert.ok(state.flags.includes("harm-others"));
    assert.ok(state.messages.some((m) => m.care && /injure or punish/i.test(m.text)));

    state = run(state);
    state = advance(state, { text: "yes", action: "consent", consented: true });
    assert.equal(state.status, "handoff");
    assert.equal(state.recommendation?.slug, "protection-spells");
  });
});

describe("the ways out", () => {
  it("declining consent sends nobody to WhatsApp", () => {
    let state = run(createGate({ source: "hero", now: 0 }));
    state = advance(state, { text: "", action: "consent", consented: false });
    assert.equal(state.status, "nurture");
    assert.equal(state.nurtureReason, "declined-consent");
    assert.equal(state.recommendation, undefined);
    assert.match(state.messages.at(-1)!.text, /Nothing has been sent/);
  });

  it("stopping part way is not treated as a failure", () => {
    let state = advance(createGate({ source: "hero", now: 0 }), {
      text: ANSWERS.situation,
    });
    state = advance(state, { text: "", action: "decline" });
    assert.equal(state.status, "nurture");
    assert.equal(state.nurtureReason, "not-ready");
  });

  it("holds back an answer with nothing in it", () => {
    let state = createGate({ source: "hero", now: 0 });
    for (const step of STEP_ORDER) {
      if (step === "consent") break;
      state = advance(state, { text: step === "situation" ? "asdf asdf asdfgh" : ANSWERS[step] });
    }
    state = advance(state, { text: "", action: "consent", consented: true });
    assert.equal(state.status, "nurture");
    assert.equal(state.nurtureReason, "too-thin");
  });

  it("asks again, kindly, for a one-word first answer", () => {
    const state = advance(createGate({ source: "hero", now: 0 }), { text: "help" });
    assert.equal(state.status, "asking");
    assert.equal(state.stepId, "situation", "the step does not advance");
    assert.match(state.messages.at(-1)!.text, /A little more/);
  });
});

describe("the model layer can only add", () => {
  it("uses the server's acknowledgement when there is one", () => {
    const state = advance(createGate({ source: "hero", now: 0 }), {
      text: ANSWERS.situation,
      assist: { acknowledgement: "That is a hard thing to write down." },
    });
    assert.ok(
      state.messages.some((m) => m.text === "That is a hard thing to write down.")
    );
    assert.equal(state.stepId, "duration", "the script still owns the order");
  });

  it("produces the same questions with no server at all", () => {
    const withAssist = run(createGate({ source: "hero", now: 0 }));
    resetMessageIds();
    const without = run(createGate({ source: "hero", now: 0 }));
    assert.deepEqual(
      withAssist.messages.filter((m) => m.stepId).map((m) => m.text),
      without.messages.filter((m) => m.stepId).map((m) => m.text)
    );
  });
});
