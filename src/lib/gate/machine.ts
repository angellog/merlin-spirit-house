/**
 * The gate's state machine.
 *
 * A pure reducer: `createGate` makes the opening state, `advance` takes one
 * turn. No network, no DOM, no clock of its own — `now` is injected — so the
 * whole funnel, including every safeguarding branch, is testable as data.
 *
 * The order of work inside a turn matters and is fixed:
 *
 *   1. safeguarding, on the raw text, before anything is recorded
 *   2. validation
 *   3. record the answer
 *   4. acknowledge
 *   5. advance
 *
 * Safeguarding runs first so that a disclosure in an answer that would
 * otherwise be rejected as too short still stops the conversation.
 */
import { recommend } from "./recommend";
import { CARE_REPLIES, REDIRECT_REPLIES, classify, screen } from "./safety";
import {
  CONSENT_TEXT,
  NURTURE_REPLIES,
  SCRIPTED_ACK,
  nextStep,
  opening,
  promptFor,
} from "./script";
import type {
  BoundaryFlag,
  GateInput,
  GateSource,
  GateState,
  Message,
  Prompt,
  ServiceSlug,
  StepId,
  Temperature,
} from "./types";

export interface CreateGateOptions {
  source: GateSource;
  service?: ServiceSlug;
  now?: number;
}

let messageCounter = 0;

/** Ids only need to be unique within a session and stable for React keys. */
function message(
  author: Message["author"],
  text: string,
  extra: Partial<Message> = {}
): Message {
  messageCounter += 1;
  return { id: `m${messageCounter}`, author, text, ...extra };
}

/** Visible for tests: makes ids deterministic across runs. */
export function resetMessageIds(): void {
  messageCounter = 0;
}

export function createGate({ source, service, now }: CreateGateOptions): GateState {
  const lines = opening(source, service);
  const prompt = promptFor("situation", service);
  return {
    status: "asking",
    stepId: "situation",
    answers: {},
    messages: [
      ...lines.map((line) => message("assistant", line)),
      message("assistant", prompt.question, { stepId: "situation" }),
    ],
    flags: [],
    source,
    service,
    startedAt: now ?? Date.now(),
    turn: 0,
  };
}

/** The prompt the composer should render for the current state. */
export function currentPrompt(state: GateState): Prompt | null {
  if (state.status !== "asking") return null;
  return promptFor(state.stepId, state.service);
}

/** Everything the visitor has typed, for scoring. */
export function transcriptText(state: GateState): string {
  const a = state.answers;
  return [a.situation, a.duration, a.tried, a.others, a.outcome]
    .filter(Boolean)
    .join(" \n");
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 1).length;
}

/**
 * A free-text answer is thin when there is almost nothing in it to pass on.
 * The threshold is low on purpose: a terse but real account ("He left in
 * March for a colleague. I want to know whether he is coming back.") must
 * pass, and only keyboard noise should fall through to the nurture reply.
 */
function tooThin(state: GateState): boolean {
  return wordCount(`${state.answers.situation ?? ""} ${state.answers.outcome ?? ""}`) < 8;
}

function enterCare(
  state: GateState,
  reason: NonNullable<GateState["careReason"]>,
  flags: BoundaryFlag[]
): GateState {
  return {
    ...state,
    status: "care",
    careReason: reason,
    temperature: "care",
    flags,
    recommendation: undefined,
    messages: [
      ...state.messages,
      message("assistant", CARE_REPLIES[reason].text, { care: true }),
    ],
    turn: state.turn + 1,
  };
}

function enterNurture(
  state: GateState,
  reason: NonNullable<GateState["nurtureReason"]>
): GateState {
  return {
    ...state,
    status: "nurture",
    nurtureReason: reason,
    temperature: "nurture",
    recommendation: undefined,
    messages: [...state.messages, message("assistant", NURTURE_REPLIES[reason])],
    turn: state.turn + 1,
  };
}

function enterHandoff(state: GateState): GateState {
  const recommendation = recommend({
    text: transcriptText(state),
    entryService: state.service,
    assistService: state.assistService,
    flags: state.flags,
    situation: state.answers.situation,
    outcome: state.answers.outcome,
  });

  const name = state.answers.name ?? "";
  const lines: string[] = [
    `Thank you, ${name}. I have written it down as you told it.`,
  ];

  if (recommendation) {
    // 03-qualifying.md: one service, why it fits in their words, the price as
    // a "from" figure with the free consultation first, the timescale as a
    // range. Then stop.
    lines.push(
      `From what you have said, the work that fits is ${recommendation.name.toLowerCase()}. ` +
        `${PRICE_PREFACE} ${recommendation.price.toLowerCase()}, and the exact figure depends on what your situation needs, which is settled in that first conversation. ` +
        `In past work of this kind people often see the first signs ${recommendation.timescale}. None of that is a promise.`
    );
  } else {
    lines.push(
      "I have not put a name to the work, because what you have described could be more than one thing and guessing would waste your time. He will say which it is."
    );
  }

  lines.push(
    "WhatsApp will open with all of it already written. You do not have to repeat yourself."
  );

  return {
    ...state,
    status: "handoff",
    temperature: "warm",
    recommendation: recommendation ?? undefined,
    messages: [
      ...state.messages,
      ...lines.map((line) => message("assistant", line)),
    ],
    turn: state.turn + 1,
  };
}

const PRICE_PREFACE =
  "The first conversation is free and there is nothing to pay for it. If you go on from there it starts";

/**
 * One turn.
 *
 * Never throws: an input the machine does not understand leaves the state
 * untouched, because a thrown error in the middle of a disclosure is the
 * worst possible failure mode here.
 */
export function advance(state: GateState, input: GateInput): GateState {
  if (state.status !== "asking") return state;

  const action = input.action ?? "answer";
  const text = typeof input.text === "string" ? input.text.trim() : "";

  if (action === "decline") {
    return enterNurture(state, "not-ready");
  }

  // 1. Safeguarding, before anything is recorded. Flags from the server are
  //    additive: a model may raise one the patterns missed, never clear one.
  const local = screen(text);
  const merged = classify([
    ...state.flags,
    ...local.flags,
    ...(input.assist?.flags ?? []),
  ]);

  if (merged.stop) {
    return enterCare(state, merged.stop, merged.flags);
  }

  const newRedirects = merged.redirects.filter((f) => !state.flags.includes(f));

  if (state.stepId === "consent" || action === "consent") {
    const withFlags = { ...state, flags: merged.flags };
    if (!input.consented) return enterNurture(withFlags, "declined-consent");
    if (tooThin(withFlags)) return enterNurture(withFlags, "too-thin");
    return enterHandoff({
      ...withFlags,
      messages: [...withFlags.messages, message("visitor", CONSENT_TEXT)],
    });
  }

  // 2. Validation. A short answer is re-asked once in the same words a person
  //    would use, never with an error style.
  const prompt = promptFor(state.stepId, state.service);
  if (prompt.minLength && text.length < prompt.minLength) {
    return {
      ...state,
      flags: merged.flags,
      messages: [
        ...state.messages,
        ...(text ? [message("visitor", text)] : []),
        // A redirect raised here has to be answered here. This return
        // records the flag, so the next turn would filter it out of
        // `newRedirects` as already seen and the framing would never be
        // declined at all — "punish him" is both a redirect and under the
        // twenty-character minimum, which is exactly the case that slipped
        // through.
        ...newRedirects.map((redirect) =>
          message("assistant", REDIRECT_REPLIES[redirect], { care: true })
        ),
        message(
          "assistant",
          "A little more, if you can. He reads these himself, and a line or two is what tells him whether this is something he can help with."
        ),
      ],
      turn: state.turn + 1,
    };
  }
  if (!text) return state;

  // 3. Record.
  const answers = { ...state.answers, [state.stepId]: text };

  // 4. Acknowledge, from the script. Silence is better than filler.
  const ack = (SCRIPTED_ACK[state.stepId] ?? "").trim();

  // 5. Advance.
  const following = nextStep(state.stepId);
  const messages: Message[] = [...state.messages, message("visitor", text)];

  for (const redirect of newRedirects) {
    messages.push(message("assistant", REDIRECT_REPLIES[redirect], { care: true }));
  }
  if (ack) messages.push(message("assistant", ack));

  if (!following) {
    return { ...state, answers, flags: merged.flags, messages, turn: state.turn + 1 };
  }

  const nextPrompt = promptFor(following, state.service);
  messages.push(message("assistant", nextPrompt.question, { stepId: following }));

  return {
    ...state,
    stepId: following,
    answers,
    flags: merged.flags,
    messages,
    turn: state.turn + 1,
  };
}

/** How far through the five questions the visitor is, for the progress line. */
export function progress(state: GateState): { done: number; total: number } {
  const funnel: StepId[] = ["situation", "duration", "tried", "others", "outcome"];
  const done = funnel.filter((s) => Boolean(state.answers[s as keyof typeof state.answers])).length;
  return { done, total: funnel.length };
}

export function temperatureOf(state: GateState): Temperature {
  if (state.status === "care") return "care";
  if (state.status === "handoff") return "warm";
  return "nurture";
}
