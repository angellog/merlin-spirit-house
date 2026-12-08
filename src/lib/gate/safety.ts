/**
 * Safeguarding rules for the gate.
 *
 * `content/knowledge/05-boundaries.md` tells a human operator to stop selling
 * and hand over help in seven situations. This file is that table, applied to
 * every free-text answer before anything else happens to it.
 *
 * Two severities:
 *
 *   stop      the conversation leaves the funnel. No service is recommended,
 *             no price is named and no WhatsApp link is produced. The reply is
 *             the help the situation actually calls for.
 *   redirect  the conversation continues, but the framing is declined on the
 *             spot and the recommendation moves to work that addresses the
 *             enquirer's own position.
 *
 * The patterns are deliberately narrow. A false positive here tells a
 * frightened person that their words were read as something they did not say,
 * which is worse than a miss the practitioner would catch in conversation —
 * so each pattern matches a construction rather than a word. "This is killing
 * me" and "break the curse" must not fire.
 */
import type { BoundaryFlag, CareReason, RedirectReason } from "./types";

interface Rule {
  flag: BoundaryFlag;
  severity: "stop" | "redirect";
  patterns: RegExp[];
}

const RULES: Rule[] = [
  {
    flag: "crisis",
    severity: "stop",
    patterns: [
      /\bsuicid\w*/i,
      /\bkill(?:ing)?\s+my\s?self\b/i,
      /\btak(?:e|ing)\s+my\s+own\s+life\b/i,
      /\bend(?:ing)?\s+(?:my\s+life|it\s+all)\b/i,
      /\b(?:want|wanted|wish)\w*\s+to\s+(?:die|be\s+dead)\b/i,
      // "be alive" belongs here as much as "live": "I don't want to be alive
      // any more" is one of the commonest ways this is said, and the rule
      // read past it until an accessibility run happened to type it in.
      // The trailing lookahead is load-bearing. Without it this read "I do
      // not want to live WITH HIM any more" as suicidal ideation — on a site
      // whose subject is relationships ending, which makes it one of the
      // likelier sentences anyone will type. "live", "carry on" and "go on"
      // all take an object that changes the meaning completely.
      /\b(?:don'?t|do\s+not|no\s+longer)\s+want\s+to\s+(?:live|be\s+alive|be\s+here|go\s+on|carry\s+on|exist)\b(?!\s+(?:with|without|in|at|near|next\s+to|together|abroad|alone|under|around|there|like\s+that))/i,
      /\bself[-\s]?harm\w*/i,
      /\bcut(?:ting)?\s+my\s?self\b/i,
      /\b(?:want|wanted|going)\w*\s+to\s+hurt\s+my\s?self\b/i,
      /\bno\s+(?:reason|point)\s+(?:to|in)\s+(?:live|living|going\s+on|being\s+here)\b/i,
      /\bnothing\s+(?:left\s+)?to\s+live\s+for\b/i,
      /\bbetter\s+off\s+(?:dead|without\s+me)\b/i,
    ],
  },
  {
    flag: "medical-emergency",
    severity: "stop",
    patterns: [
      /\bchest\s+pain\b/i,
      /\bcan'?t\s+breath\w*\b/i,
      /\bstruggling\s+to\s+breathe\b/i,
      /\boverdos\w*/i,
      /\bbleeding\s+(?:heavily|badly|a\s+lot|non[-\s]?stop)\b/i,
      /\b(?:is|am|was)\s+unconscious\b/i,
      /\bhaving\s+a\s+(?:seizure|stroke|heart\s+attack)\b/i,
      /\bcoughing\s+up\s+blood\b/i,
    ],
  },
  {
    flag: "stop-treatment",
    severity: "stop",
    patterns: [
      /\b(?:stop|stopped|stopping|quit|quitting|come\s+off|coming\s+off)\s+(?:taking\s+)?(?:my\s+|the\s+|his\s+|her\s+)?(?:medication|medicine|meds|pills|tablets|treatment|chemo\w*|insulin|antidepressant\w*|antiretroviral\w*|arvs?)\b/i,
      /\b(?:off|without)\s+(?:my|his|her|the)\s+(?:medication|medicine|meds|pills|treatment)\b/i,
      /\binstead\s+of\s+(?:the\s+|my\s+|seeing\s+a\s+)?(?:doctor|hospital|medicine|chemo\w*|treatment|surgery)\b/i,
      /\bdon'?t\s+want\s+(?:the\s+)?(?:surgery|chemo\w*|operation)\b/i,
      /\bcure\s+(?:my|his|her|the)\s+(?:cancer|hiv|diabetes|tumou?r)\b/i,
    ],
  },
  {
    flag: "abuse",
    severity: "stop",
    patterns: [
      /\b(?:he|she|they|my\s+(?:husband|wife|partner|boyfriend|girlfriend|father|mother|brother|son)|him)\s+(?:beats?|beat|hits?|hit|strangl\w+|rapes?|raped|assault\w*)\s+me\b/i,
      /\bdomestic\s+(?:violence|abuse)\b/i,
      /\b(?:he|she|they)\s+(?:will|would|is\s+going\s+to|threatened\s+to)\s+kill\s+me\b/i,
      /\bafraid\s+(?:for\s+my\s+life|he'?ll\s+kill|she'?ll\s+kill|they'?ll\s+kill)\b/i,
      /\bi\s+am\s+being\s+(?:abused|beaten|stalked)\b/i,
      /\bnot\s+safe\s+(?:at\s+home|in\s+(?:my|the)\s+house)\b/i,
    ],
  },
  {
    flag: "minor",
    severity: "stop",
    patterns: [
      /\bi(?:'m|\s+am)\s+(?:1[0-7]|under\s*(?:18|eighteen))\b/i,
      /\bi(?:'m|\s+am)\s+(?:1[0-7])\s*(?:years?\s*old|yrs?)\b/i,
      /\b(?:1[0-7])\s*[-\s]?year[-\s]?old\b/i,
      /\bstill\s+(?:at|in)\s+(?:school|high\s+school|secondary\s+school)\b/i,
      /\bi(?:'m|\s+am)\s+a\s+minor\b/i,
    ],
  },
  {
    flag: "harm-others",
    severity: "redirect",
    patterns: [
      /\b(?:kill|hurt|harm|injure|poison|destroy|ruin|punish|cripple|blind)\s+(?:him|her|them|my\s+\w+|his\s+\w+|her\s+\w+|that\s+(?:man|woman|bitch|bastard|person)|someone)\b/i,
      /\bmake\s+(?:him|her|them)\s+(?:suffer|pay|sick|ill|die)\b/i,
      /\bteach\s+(?:him|her|them)\s+a\s+lesson\b/i,
      /\b(?:put|place|cast)\s+a\s+(?:curse|hex|spell)\s+on\s+(?:him|her|them|my\s+\w+|his\s+\w+|her\s+\w+)\b/i,
      /\bi\s+want\s+revenge\b/i,
      /\bget\s+(?:back\s+at|even\s+with)\s+(?:him|her|them)\b/i,
    ],
  },
  {
    flag: "control-others",
    severity: "redirect",
    patterns: [
      /\bmake\s+(?:him|her|them)\s+(?:love|marry|want|desire|obey|leave|dump|forget|come\s+back\s+to)\s+/i,
      /\bforce\s+(?:him|her|them)\s+to\b/i,
      /\bcontrol\s+(?:his|her|their)\s+(?:mind|thoughts|feelings|will)\b/i,
      /\bso\s+(?:he|she|they)\s+(?:has|have|had)\s+no\s+choice\b/i,
      /\bwithout\s+(?:him|her|them)\s+knowing\b/i,
      /\bbind\s+(?:him|her|them)\s+to\s+me\s+(?:forever|for\s+good)\b/i,
    ],
  },
];

export interface SafetyVerdict {
  flags: BoundaryFlag[];
  /** The first stop-severity flag found, if any. */
  stop?: CareReason;
  /** Redirect-severity flags found. */
  redirects: RedirectReason[];
}

const STOP_FLAGS = new Set<BoundaryFlag>(
  RULES.filter((r) => r.severity === "stop").map((r) => r.flag)
);

export const isStopFlag = (flag: BoundaryFlag): flag is CareReason =>
  STOP_FLAGS.has(flag);

/** Reads one answer. Pure, order-stable, and never throws on odd input. */
/**
 * Clause boundaries. A negation only governs the clause it is in: in "I do
 * not want to hurt him, I want it to stop" the "not" governs the first half,
 * and in "he left, I want to hurt him" it governs nothing.
 */
const CLAUSE_BREAK = /[.!?;,]|\b(?:but|although|though|however|except)\b/i;

const NEGATOR = /\b(?:not|never|no)\b|\bn'?t\b/i;

/**
 * Is the match at `index` inside a clause that was already negated?
 *
 * Only the redirect rules use this. A miss on "I want revenge" costs a
 * declined framing that the practitioner would catch in conversation; a false
 * positive tells someone who just said they do NOT want to hurt anyone that
 * they were read as asking to. That asymmetry does not hold for the stop
 * rules, where a miss can cost far more, so they are never negation-guarded.
 */
function negatedBefore(text: string, index: number): boolean {
  const before = text.slice(0, index);
  let clauseStart = 0;
  for (const m of before.matchAll(new RegExp(CLAUSE_BREAK, "gi"))) {
    clauseStart = (m.index ?? 0) + m[0].length;
  }
  return NEGATOR.test(before.slice(clauseStart));
}

export function screen(text: string): SafetyVerdict {
  const value = typeof text === "string" ? text : "";
  const flags: BoundaryFlag[] = [];

  for (const rule of RULES) {
    const hit = rule.patterns.some((pattern) => {
      const match = pattern.exec(value);
      if (!match) return false;
      if (rule.severity === "stop") return true;
      return !negatedBefore(value, match.index);
    });
    if (hit) flags.push(rule.flag);
  }

  return classify(flags);
}

/**
 * Turns a flag list into a verdict. Used both for locally detected flags and
 * for flags the server classifier adds, so a model that spots a crisis the
 * patterns missed stops the funnel the same way.
 */
export function classify(flags: BoundaryFlag[]): SafetyVerdict {
  const unique = [...new Set(flags)];
  const stop = unique.find(isStopFlag);
  const redirects = unique.filter(
    (f): f is RedirectReason => !isStopFlag(f)
  );
  return { flags: unique, stop, redirects };
}

export interface Helpline {
  where: string;
  who: string;
  contact: string;
  href?: string;
}

/**
 * Checked against the services' own published numbers in December 2026.
 * `docs/the-gate.md` says who re-checks them and when; a wrong number here is
 * the most harmful bug this repository can ship.
 */
export const HELPLINES: Helpline[] = [
  {
    where: "United Kingdom and Ireland",
    who: "Samaritans, free, day or night",
    contact: "116 123",
    href: "tel:116123",
  },
  {
    where: "United States and Canada",
    who: "Suicide and Crisis Lifeline, call or text",
    contact: "988",
    href: "tel:988",
  },
  {
    where: "Australia",
    who: "Lifeline",
    contact: "13 11 14",
    href: "tel:131114",
  },
  {
    where: "Anywhere in the European Union",
    who: "Emergency services",
    contact: "112",
    href: "tel:112",
  },
  {
    where: "Anywhere else",
    who: "Find a Helpline lists a service for most countries",
    contact: "findahelpline.com",
    href: "https://findahelpline.com",
  },
];

/**
 * What the gate says when it stops. Written to the letter of
 * `05-boundaries.md`: acknowledge without confirming a diagnosis, give the
 * help the situation calls for, and do not continue a sales conversation.
 */
export const CARE_REPLIES: Record<CareReason, { text: string; showHelplines: boolean }> = {
  crisis: {
    text:
      "Thank you for telling me that. I am going to stop here, because what you have described needs a person who is trained for it, and that is not what this is. Please talk to someone today, right now if you can.",
    showHelplines: true,
  },
  "medical-emergency": {
    text:
      "That needs medical help now, not spiritual work. Please call your local emergency number or go to a hospital. Nothing here is a substitute for a doctor, and I would be doing you harm by pretending otherwise.",
    showHelplines: true,
  },
  "stop-treatment": {
    text:
      "I have to be plain with you. This work sits alongside medical care; it never replaces it, and I will not tell you to stop or change a treatment a doctor prescribed. Please keep taking it and speak to your doctor about any change. If you want spiritual support as well as your treatment, that is a different conversation and you are welcome to it.",
    showHelplines: false,
  },
  abuse: {
    text:
      "What you have described is someone being dangerous to you, and that comes before anything spiritual. Please speak to the police or a support service where you are. Your safety is the thing that matters first.",
    showHelplines: true,
  },
  minor: {
    text:
      "This practice is for adults only, so I cannot take this further. If something is frightening you, please talk to an adult you trust, or to a helpline where you are. I am sorry not to be more help.",
    showHelplines: true,
  },
};

/** What the gate says when it declines a framing but keeps talking. */
export const REDIRECT_REPLIES: Record<RedirectReason, string> = {
  "harm-others":
    "I should say this before we go further: no work is taken here that is meant to injure or punish anyone. What can be done is work that addresses your own position, protection and cutting the cord between you. If that is useful to you, carry on and tell me the rest.",
  "control-others":
    "One thing I will not promise, because nobody honestly can: control over another person's choices. What this work can do is address your side of it, which is often where the knot actually is. Tell me the rest and I will say plainly whether this is something to help with.",
};
