import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildHandoffUrl,
  buildLead,
  buildPrefill,
  cleanWhatsappNumber,
  kampalaTime,
} from "../../src/lib/gate/handoff";
import { advance, createGate } from "../../src/lib/gate/machine";
import type { GateState, StepId } from "../../src/lib/gate/types";

const ANSWERS: Partial<Record<StepId, string>> = {
  situation: "He left in March for someone at his work and blocked me everywhere.",
  duration: "Months",
  tried: "Counselling or therapy",
  others: "A partner or former partner",
  outcome: "To understand whether it is finished, and to stop waiting.",
  region: "Ireland",
  name: "Aoife",
};

function finished(): GateState {
  let state = createGate({ source: "service", service: "love-spells", now: Date.now() });
  while (state.status === "asking" && state.stepId !== "consent") {
    state = advance(state, { text: ANSWERS[state.stepId] ?? "" });
  }
  return advance(state, { text: "yes", action: "consent", consented: true });
}

describe("the lead the practice keeps", () => {
  it("carries every answer and the temperature", () => {
    const lead = buildLead(finished());
    assert.equal(lead.name, "Aoife");
    assert.equal(lead.region, "Ireland");
    assert.equal(lead.temperature, "warm");
    assert.equal(lead.source, "service");
    assert.equal(lead.service, "love-spells");
    assert.match(lead.situation, /blocked me everywhere/);
    assert.ok(lead.elapsedSeconds >= 0);
  });

  it("clips a very long answer rather than truncating the message", () => {
    let state = createGate({ source: "hero", now: Date.now() });
    const long = "a ".repeat(2000);
    state = advance(state, { text: long });
    while (state.status === "asking" && state.stepId !== "consent") {
      state = advance(state, { text: ANSWERS[state.stepId] ?? "something" });
    }
    state = advance(state, { text: "yes", action: "consent", consented: true });
    const lead = buildLead(state);
    assert.ok(lead.situation.length <= 1200);
    assert.ok(lead.situation.endsWith("…"));
  });
});

describe("the WhatsApp message", () => {
  it("reads as the visitor speaking, with the whole brief in it", () => {
    const prefill = buildPrefill(buildLead(finished()));
    assert.match(prefill, /^Hello Prof\. Ndaula, this is Aoife writing from Ireland\./);
    assert.match(prefill, /What is happening: He left in March/);
    assert.match(prefill, /How long: Months/);
    assert.match(prefill, /What I have tried: Counselling or therapy/);
    assert.match(prefill, /Who else is involved: A partner or former partner/);
    assert.match(prefill, /What a good outcome looks like: To understand whether/);
    assert.match(prefill, /the first conversation is free/i);
  });

  it("never puts a promise or a price in the visitor's mouth", () => {
    const prefill = buildPrefill(buildLead(finished()));
    assert.ok(!/\$\d/.test(prefill));
    assert.ok(!/guarantee/i.test(prefill));
  });

  it("builds a wa.me link with the brief encoded", () => {
    const lead = buildLead(finished());
    const url = buildHandoffUrl("+256 788 546704", lead);
    assert.ok(url.startsWith("https://wa.me/256788546704?text="));
    const text = decodeURIComponent(url.split("?text=")[1]);
    assert.equal(text, buildPrefill(lead));
  });

  it("survives a lead with nothing in it", () => {
    const empty = {
      ...buildLead(finished()),
      name: "",
      region: "",
      serviceName: null,
    };
    const prefill = buildPrefill(empty);
    assert.match(prefill, /this is someone writing from overseas/);
  });
});

describe("cleanWhatsappNumber", () => {
  it("keeps digits only", () => {
    assert.equal(cleanWhatsappNumber("+256 (788) 546-704"), "256788546704");
    assert.equal(cleanWhatsappNumber(""), "");
  });
});

describe("kampalaTime", () => {
  it("is the practitioner's wall clock, not the visitor's", () => {
    // 2026-06-01T09:00:00Z is 12:00 in Kampala, which is UTC+3 all year.
    assert.equal(kampalaTime(new Date("2026-06-01T09:00:00Z")), "12:00");
    assert.equal(kampalaTime(new Date("2026-12-01T22:30:00Z")), "01:30");
  });
});
