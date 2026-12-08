/**
 * The gate: the conversation that stands between a visitor tapping WhatsApp
 * and the practitioner's phone.
 *
 * Nothing here talks to a network or a browser. The machine is a pure
 * reducer so the whole funnel — including every safeguarding branch — can be
 * driven and asserted in tests without a DOM.
 */

/** The eight services, keyed by their route segment. */
export type ServiceSlug =
  | "love-spells"
  | "binding-spells"
  | "curse-removal"
  | "protection-spells"
  | "money-spells"
  | "traditional-healing"
  | "spirit-blessings"
  | "voodoo-spells";

/** Where on the site the visitor opened the gate. */
export type GateSource =
  | "hero"
  | "nav"
  | "float"
  | "mobile-bar"
  | "banner"
  | "service"
  | "pricing"
  | "close"
  | "consultation"
  | "contact"
  | "blog";

export type StepId =
  | "situation"
  | "duration"
  | "tried"
  | "others"
  | "outcome"
  | "region"
  | "name"
  | "consent";

/** Every terminal the conversation can reach. */
export type Terminal = "handoff" | "care" | "nurture";

export type GateStatus = "asking" | Terminal;

/**
 * Why the conversation left the funnel. `stop` reasons end it: the honest
 * answer is help, not a booking. `redirect` reasons stay in the funnel but
 * change what is recommended and what the assistant says.
 */
export type CareReason =
  | "crisis"
  | "medical-emergency"
  | "stop-treatment"
  | "abuse"
  | "minor";

export type RedirectReason = "harm-others" | "control-others";

export type BoundaryFlag = CareReason | RedirectReason;

export type NurtureReason =
  | "declined-consent"
  | "not-ready"
  | "too-thin";

/** How warm the lead is by the time it reaches a terminal. */
export type Temperature = "warm" | "nurture" | "care";

export interface Answers {
  situation: string;
  duration: string;
  tried: string;
  others: string;
  outcome: string;
  region: string;
  name: string;
}

export type MessageAuthor = "assistant" | "visitor";

export interface Message {
  id: string;
  author: MessageAuthor;
  /** Plain text. The UI never renders HTML from a message. */
  text: string;
  /** Set on the assistant turn that belongs to a step, for test assertions. */
  stepId?: StepId;
  /** Marks a safeguarding turn so the UI can give it its own ground. */
  care?: boolean;
}

export interface Choice {
  value: string;
  label: string;
}

/** What the composer should offer for the current step. */
export interface Prompt {
  stepId: StepId;
  /** The question itself, already contextualised by the entry service. */
  question: string;
  kind: "text" | "choice" | "consent";
  /** Tappable answers. On a `text` step these prefill rather than submit. */
  choices?: Choice[];
  placeholder?: string;
  /** Minimum characters for a free-text answer to count as an answer. */
  minLength?: number;
  /** Shown under the field. Never a sales line. */
  note?: string;
}

export interface Recommendation {
  slug: ServiceSlug;
  name: string;
  path: string;
  /** The price floor sentence, taken verbatim from the knowledge base. */
  price: string;
  /** A timescale range, framed as past experience, never a date. */
  timescale: string;
  /** Why this one, in the visitor's own words where possible. */
  because: string;
}

export interface GateState {
  status: GateStatus;
  stepId: StepId;
  answers: Partial<Answers>;
  messages: Message[];
  flags: BoundaryFlag[];
  careReason?: CareReason;
  nurtureReason?: NurtureReason;
  /** Set once a terminal is reached. */
  recommendation?: Recommendation;
  temperature?: Temperature;
  /** The entry context, fixed when the gate opens. */
  source: GateSource;
  service?: ServiceSlug;
  startedAt: number;
  /** Bumped on every turn; the UI keys its scroll and aria-live off it. */
  turn: number;
}

export type GateAction = "answer" | "decline" | "consent";

export interface GateInput {
  /**
   * What the turn is. `answer` is the default; `decline` is the visitor
   * choosing to stop, which is offered at every step and is never treated as
   * a failure; `consent` carries the final yes or no.
   */
  action?: GateAction;
  /** What the visitor typed or tapped. */
  text: string;
  /** Set on a consent step. */
  consented?: boolean;
  /**
   * A classification from the server, when one came back in time. The machine
   * works without it; it only ever adds a flag or sharpens the recommendation,
   * and can never remove a flag the local rules raised.
   */
  assist?: GateAssist;
  /** Injected in tests so ids and timings are deterministic. */
  now?: number;
}

/** The constrained shape the model is allowed to return. */
export interface GateAssist {
  /** One short sentence acknowledging what was just said. Validated before use. */
  acknowledgement?: string;
  /** Boundary signals the local rules may have missed. Additive only. */
  flags?: BoundaryFlag[];
  /** The service the answer points at, used only to break a local tie. */
  service?: ServiceSlug;
}

/** What gets handed to the practitioner and stored, once and only after consent. */
export interface Lead {
  name: string;
  region: string;
  service: ServiceSlug | null;
  serviceName: string | null;
  situation: string;
  duration: string;
  tried: string;
  others: string;
  outcome: string;
  flags: BoundaryFlag[];
  temperature: Temperature;
  source: GateSource;
  /** Seconds between opening the gate and consenting. */
  elapsedSeconds: number;
  /** ISO 8601, set on the server. */
  receivedAt?: string;
}
