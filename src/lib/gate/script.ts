/**
 * The words the gate says.
 *
 * The five questions are `content/knowledge/03-qualifying.md` verbatim in
 * intent: "Ask conversationally, two or three at a time. Never as a form."
 * A web conversation cannot ask three at once without becoming a form, so it
 * asks them one at a time and keeps the register of the playbook's templates
 * — acknowledge, never open with a price, never invent urgency.
 *
 * Everything here is scripted. When `ANTHROPIC_API_KEY` is set the server may
 * prepend one acknowledging sentence to a question (see `assist.ts`), but the
 * question itself, its order and every terminal are fixed here, so the gate
 * behaves identically with no model, no key and no network.
 */
import { business, serviceBySlug } from "./knowledge";
import type { Choice, GateSource, Prompt, ServiceSlug, StepId } from "./types";

export const STEP_ORDER: StepId[] = [
  "situation",
  "duration",
  "tried",
  "others",
  "outcome",
  "region",
  "name",
  "consent",
];

export function nextStep(step: StepId): StepId | null {
  const i = STEP_ORDER.indexOf(step);
  return i >= 0 && i < STEP_ORDER.length - 1 ? STEP_ORDER[i + 1] : null;
}

/**
 * The practitioner's name as the gate says it. The gate speaks as the
 * practice, not as a person pretending to be him: `05-boundaries.md` forbids
 * claiming more than is true, and claiming to be him would be the largest
 * untruth on the page.
 */
export const PRACTITIONER = business.practitioner;

/** Services whose enquiries arrive frightened. The opener softens for these. */
const GENTLE: ServiceSlug[] = ["curse-removal", "protection-spells", "traditional-healing"];

/**
 * The first thing the visitor reads: one line, because the hero holds one
 * idea. Contextualised by the page they came from, the way a WhatsApp prefill
 * tells an operator which page drew them (`06-whatsapp-playbook.md`).
 */
export function opening(source: GateSource, service?: ServiceSlug): string[] {
  const svc = serviceBySlug(service);
  const gentle = service ? GENTLE.includes(service) : false;

  if (svc && gentle) {
    return [
      `You were reading about ${svc.name.toLowerCase()}, which is a frightening thing to be reading about. Before WhatsApp, the same few things ${PRACTITIONER} would ask. Take your time.`,
    ];
  }
  if (svc) {
    return [
      `You were reading about ${svc.name.toLowerCase()}. The same few things ${PRACTITIONER} would ask, then WhatsApp. Two minutes, no cost, stop whenever.`,
    ];
  }
  return [
    `The same few things ${PRACTITIONER} would ask, then WhatsApp. Two minutes, no cost, stop whenever.`,
  ];
}

export const CONSENT_TEXT =
  "Send what I have told you to " +
  PRACTITIONER +
  ", and open WhatsApp.";

export const CONSENT_DETAIL =
  "Your answers go to the practice by email and are carried into the WhatsApp message so you do not have to type it all again. Nothing is sent until you choose this, and nothing on this page is shared with anyone else. Messages over the internet cannot be guaranteed secure.";

/**
 * Europe first, because that is where the practice's clients are. "Somewhere
 * else" is a real option rather than a long list nobody scrolls.
 */
export const REGIONS: Choice[] = [
  { value: "United Kingdom", label: "United Kingdom" },
  { value: "Ireland", label: "Ireland" },
  { value: "France", label: "France" },
  { value: "Germany", label: "Germany" },
  { value: "Netherlands or Belgium", label: "Netherlands or Belgium" },
  { value: "Spain, Portugal or Italy", label: "Spain, Portugal or Italy" },
  { value: "Scandinavia", label: "Scandinavia" },
  { value: "Elsewhere in Europe", label: "Elsewhere in Europe" },
  { value: "United States or Canada", label: "United States or Canada" },
  { value: "Australia or New Zealand", label: "Australia or New Zealand" },
  { value: "Africa", label: "Africa" },
  { value: "Somewhere else", label: "Somewhere else" },
];

const DURATIONS: Choice[] = [
  { value: "Days", label: "Days" },
  { value: "Weeks", label: "Weeks" },
  { value: "Months", label: "Months" },
  { value: "Years", label: "Years" },
  { value: "As long as I can remember", label: "As long as I can remember" },
];

const TRIED: Choice[] = [
  { value: "Nothing yet", label: "Nothing yet" },
  { value: "I have seen a doctor", label: "I have seen a doctor" },
  { value: "I have been to another practitioner", label: "Another practitioner" },
  { value: "I have tried on my own", label: "On my own" },
  { value: "Counselling or therapy", label: "Counselling or therapy" },
];

const OTHERS: Choice[] = [
  { value: "No, it is just me", label: "Just me" },
  { value: "A partner or former partner", label: "A partner or ex" },
  { value: "A family member", label: "Family" },
  { value: "Someone at work or in business", label: "Work or business" },
  { value: "Someone I believe is working against me", label: "Someone against me" },
];

/**
 * The prompt for a step. The question text never changes with the answers
 * before it; what changes is the one acknowledging sentence the server may
 * add above it, which is a separate message.
 */
export function promptFor(step: StepId, service?: ServiceSlug): Prompt {
  switch (step) {
    case "situation":
      return {
        stepId: "situation",
        question: "What has been happening? Tell it your own way.",
        kind: "text",
        placeholder: "Start wherever it starts. There is no right way to put it.",
        minLength: 20,
      };
    case "duration":
      return {
        stepId: "duration",
        question: "How long has it been going on?",
        kind: "choice",
        choices: DURATIONS,
      };
    case "tried":
      return {
        stepId: "tried",
        question: "What have you already tried?",
        kind: "choice",
        choices: TRIED,
        placeholder: "Or say it in your own words.",
      };
    case "others":
      return {
        stepId: "others",
        question: "Is anyone else involved?",
        kind: "choice",
        choices: OTHERS,
        placeholder: "Or say it in your own words.",
      };
    case "outcome":
      return {
        stepId: "outcome",
        question: "What would a good outcome look like for you?",
        kind: "text",
        placeholder: "The thing that would make this feel resolved.",
        minLength: 10,
        note: service
          ? "This is the question that decides whether this is work he can help with."
          : "This is the most useful question of the five.",
      };
    case "region":
      return {
        stepId: "region",
        question: "Where are you writing from?",
        kind: "choice",
        choices: REGIONS,
        note: "So he knows what hour it is where you are before he replies.",
      };
    case "name":
      return {
        stepId: "name",
        question: "And what should he call you?",
        kind: "text",
        placeholder: "A first name is enough.",
        minLength: 2,
        note: "A first name is enough. It is not checked against anything.",
      };
    case "consent":
      return {
        stepId: "consent",
        question: "That is everything he needs.",
        kind: "consent",
        note: CONSENT_DETAIL,
      };
  }
}

/** The one-line acknowledgement used when no model is available. */
export const SCRIPTED_ACK: Record<StepId, string> = {
  situation: "Thank you for writing that out.",
  duration: "",
  tried: "",
  others: "",
  outcome: "",
  region: "",
  name: "",
  consent: "",
};

export const NURTURE_REPLIES = {
  "declined-consent":
    "That is completely fine. Nothing has been sent and nothing has been kept. If you would rather write in your own time, the contact form reaches the same place, and everything the practice charges is on the pricing page.",
  "not-ready":
    "No pressure at all. Nothing has been sent. The pages on this site say what the work is and what it costs; write whenever you are ready, or not at all.",
  "too-thin":
    "I do not have enough to pass on yet, and sending a few words would waste your time and his. When you are ready to say more, start again here, or use the contact form and take as long as you like over it.",
} as const;
