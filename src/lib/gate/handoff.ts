/**
 * The handoff: turning a finished conversation into the WhatsApp message the
 * visitor sends and the lead record the practice keeps.
 *
 * `06-whatsapp-playbook.md` says the prefill is how the practitioner knows
 * which page drew someone before they type anything. The gate replaces a
 * one-line prefill with the whole brief, so stage 2 of the playbook —
 * "understand, the real work" — has already happened by the time the phone
 * buzzes.
 */
import { serviceBySlug } from "./knowledge";
import { PRACTITIONER } from "./script";
import { temperatureOf } from "./machine";
import type { GateState, Lead } from "./types";

export function cleanWhatsappNumber(num: string): string {
  return (num ?? "").replace(/[^0-9]/g, "");
}

/** Keeps one answer from running away with the message. */
function clip(value: string | undefined, max: number): string {
  const text = (value ?? "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export function buildLead(state: GateState): Lead {
  const service = state.recommendation
    ? serviceBySlug(state.recommendation.slug)
    : undefined;
  return {
    name: clip(state.answers.name, 60),
    region: clip(state.answers.region, 60),
    service: service?.slug ?? null,
    serviceName: service?.name ?? null,
    situation: clip(state.answers.situation, 1200),
    duration: clip(state.answers.duration, 80),
    tried: clip(state.answers.tried, 200),
    others: clip(state.answers.others, 200),
    outcome: clip(state.answers.outcome, 600),
    flags: state.flags,
    temperature: temperatureOf(state),
    source: state.source,
    elapsedSeconds: Math.max(
      0,
      Math.round((Date.now() - state.startedAt) / 1000)
    ),
  };
}

/**
 * The message body the visitor sends. Written in the visitor's voice, because
 * it is their message: the practitioner must be able to read it as a person
 * speaking, not as a form submission.
 */
export function buildPrefill(lead: Lead): string {
  const lines = [
    `Hello ${PRACTITIONER}, this is ${lead.name || "someone"} writing from ${lead.region || "overseas"}.`,
    "",
    `I answered the questions on your website. Here is what I said.`,
    "",
    `What is happening: ${lead.situation}`,
    `How long: ${lead.duration}`,
    `What I have tried: ${lead.tried}`,
    `Who else is involved: ${lead.others}`,
    `What a good outcome looks like: ${lead.outcome}`,
  ];

  if (lead.serviceName) {
    lines.push("", `The website suggested this might be ${lead.serviceName.toLowerCase()}.`);
  }

  lines.push("", "I understand the first conversation is free.");
  return lines.join("\n");
}

/** `https://wa.me/<number>?text=<the brief>`. */
export function buildHandoffUrl(number: string, lead: Lead): string {
  const digits = cleanWhatsappNumber(number);
  return `https://wa.me/${digits}?text=${encodeURIComponent(buildPrefill(lead))}`;
}

/**
 * The practitioner's local time, so a visitor in Europe knows what hour they
 * are writing into. A real fact, computed, never a claim about response speed.
 */
export function kampalaTime(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Kampala",
  }).format(now);
}
