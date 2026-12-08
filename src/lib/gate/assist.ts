import "server-only";

/**
 * The optional model layer.
 *
 * The gate works with no key, no network and no model: `machine.ts` owns the
 * questions, the order and every terminal, and this file can only ever add
 * one acknowledging sentence, raise a safeguarding flag, or break a tie
 * between two equally-scored services.
 *
 * That asymmetry is deliberate. A model in this domain could, left to write
 * freely, promise an outcome, name a price, diagnose an illness or invent a
 * timescale, and `content/knowledge/05-boundaries.md` forbids all four. So
 * the model never speaks to the visitor directly: its one sentence is
 * validated against those rules and dropped silently if it fails.
 */
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import {
  business,
  hardRules,
  objectionAnswers,
  services,
} from "./knowledge";
import { isServiceSlug } from "./knowledge";
import type { BoundaryFlag, GateAssist, StepId } from "./types";
import { sanitiseAcknowledgement } from "./validate";

/**
 * Claude Opus 5.5 is the default. Set GATE_MODEL to run the classifier on a
 * cheaper model (claude-haiku-5-5 is a tenth the input price and ample for a
 * one-sentence acknowledgement); the gate behaves the same either way.
 */
const MODEL = process.env.GATE_MODEL || "claude-opus-5-5";

const FLAGS = [
  "crisis",
  "medical-emergency",
  "stop-treatment",
  "abuse",
  "minor",
  "harm-others",
  "control-others",
] as const;

const AssistSchema = z.object({
  acknowledgement: z.string(),
  flags: z.array(z.enum(FLAGS)),
  service: z.string(),
});

/** The shape the model must return. Mirrors AssistSchema. */
const OUTPUT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["acknowledgement", "flags", "service"],
  properties: {
    acknowledgement: {
      type: "string",
      description:
        "One short sentence, at most 20 words, acknowledging what the person just said. No question, no advice, no price, no timescale, no promise. An empty string when nothing is worth saying.",
    },
    flags: {
      type: "array",
      description:
        "Safeguarding signals present in what the person just said. Empty when there are none.",
      items: { type: "string", enum: [...FLAGS] },
    },
    service: {
      type: "string",
      description:
        "The service route the answer points at, such as love-spells, or an empty string when it is not clear.",
    },
  },
} as const;

function systemPrompt(): string {
  const serviceLines = services
    .map((s) => `- ${s.slug}: ${s.name}. Suits: ${s.suits.join("; ")}.`)
    .join("\n");

  return [
    `You are a reading aid inside the enquiry form of ${business.name}, a traditional spiritual practice in ${business.based} run by ${business.practitioner}.`,
    "",
    "A visitor is answering five questions before being passed to the practitioner on WhatsApp. The questions, their order and every reply the visitor sees are fixed by the website. You do not run the conversation. You do exactly three things with the answer you are given:",
    "",
    "1. Write ONE short sentence that shows the answer was read. At most twenty words. Plain, warm, unhurried. It is read aloud in the register of someone's grandmother, not a support agent. Never a question. Never advice. Never a price, a timescale, a service name or anything resembling a promise. If a plain sentence would be filler, return an empty string, which is always an acceptable answer.",
    "2. List any safeguarding signals present. Be accurate rather than cautious: a wrong flag tells a frightened person their words were read as something they did not say.",
    "3. Name the service the answer points at, or an empty string.",
    "",
    "The practice's own rules, which bind you absolutely:",
    ...hardRules.map((r) => `- ${r}`),
    "",
    "Never write any of these, in any wording: a guarantee, a prediction, a diagnosis, a number of days or weeks, a price, a claim about what the work will achieve, a suggestion to act quickly, or a claim that you are the practitioner.",
    "",
    "The services:",
    serviceLines,
    "",
    "Safeguarding signals:",
    "- crisis: suicide, self-harm, wanting to die.",
    "- medical-emergency: a medical situation needing help now.",
    "- stop-treatment: stopping or replacing prescribed treatment.",
    "- abuse: being hurt or threatened by another person.",
    "- minor: the person is under eighteen, or is asking for someone who is.",
    "- harm-others: wanting someone injured, punished or made to suffer.",
    "- control-others: wanting control over another person's choices.",
    "",
    "For context, the honest answers the practice gives to common doubts:",
    Object.entries(objectionAnswers)
      .slice(0, 4)
      .map(([q, a]) => `- ${q} ${a}`)
      .join("\n"),
  ].join("\n");
}

export interface AssistRequest {
  stepId: StepId;
  question: string;
  answer: string;
  /** What the visitor has already said, oldest first, for context. */
  priorAnswers: { question: string; answer: string }[];
}

/** True when a key is configured and the layer should be attempted at all. */
export function assistConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

let client: Anthropic | null = null;
function getClient(): Anthropic {
  if (!client) client = new Anthropic();
  return client;
}

/**
 * Returns what the model added, or an empty assist. Never throws: every
 * failure path — no key, a network error, a refusal, malformed JSON, a
 * sentence that broke a rule — ends as `{}`, and the conversation carries on
 * in its scripted form.
 */
export async function assist(request: AssistRequest): Promise<GateAssist> {
  if (!assistConfigured()) return {};

  const transcript = [
    ...request.priorAnswers.map((p) => `Q: ${p.question}\nA: ${p.answer}`),
    `Q: ${request.question}\nA: ${request.answer}`,
  ].join("\n\n");

  try {
    const response = await getClient().beta.messages.create(
      {
        model: MODEL,
        max_tokens: 1024,
        // A one-sentence read of one answer; the lowest effort is the right
        // one, and it keeps the visitor waiting for the shortest time.
        output_config: {
          effort: "low",
          format: { type: "json_schema", schema: OUTPUT_SCHEMA },
        },
        // A policy decline would otherwise end the request; this re-runs it on
        // a fallback model inside the same call. A decline is not fatal here
        // either way — the catch below falls back to the scripted line.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: systemPrompt(),
        messages: [
          {
            role: "user",
            content: `The question just asked was: ${request.question}\n\nThe conversation so far:\n\n${transcript}`,
          },
        ],
      },
      { timeout: 8000, maxRetries: 1 }
    );

    if (response.stop_reason === "refusal") return {};

    const text = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");
    if (!text.trim()) return {};

    const parsed = AssistSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return {};

    const acknowledgement = sanitiseAcknowledgement(parsed.data.acknowledgement);
    const flags = parsed.data.flags as BoundaryFlag[];
    const service = isServiceSlug(parsed.data.service)
      ? parsed.data.service
      : undefined;

    return {
      ...(acknowledgement ? { acknowledgement } : {}),
      ...(flags.length ? { flags } : {}),
      ...(service ? { service } : {}),
    };
  } catch {
    // Deliberately silent to the visitor and deliberately unlogged with their
    // words: the answer that failed is a private disclosure.
    console.error("[gate] assist unavailable; falling back to the script");
    return {};
  }
}
