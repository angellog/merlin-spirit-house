/**
 * Which one service to name.
 *
 * `03-qualifying.md`: "Name **one** service, not a menu. A list signals
 * guessing." So this returns exactly one, with the reason in the visitor's own
 * words where it can find them.
 *
 * The scoring is deterministic keyword weight over what the visitor typed.
 * The model, where one is configured, can only break a tie — it never
 * overrides a clear local winner, and it can never move the recommendation
 * away from protection work once a consent boundary has been flagged.
 */
import { serviceBySlug, services } from "./knowledge";
import type { BoundaryFlag, Recommendation, ServiceSlug } from "./types";

/**
 * Terms per service. The first group of each list is lifted from the service's
 * own "who it suits" lines in `knowledge.json`; the rest are the words people
 * actually use for the same thing.
 */
const TERMS: Record<ServiceSlug, string[]> = {
  "love-spells": [
    "cold", "distant", "moved on", "wrong partner", "interference",
    "love", "lover", "ex", "boyfriend", "girlfriend", "husband", "wife",
    "partner", "relationship", "breakup", "broke up", "left me", "dumped",
    "reunite", "reconcile", "back together", "romance", "dating", "lonely",
  ],
  "binding-spells": [
    "pulling away", "infidelity", "rival", "commitment",
    "binding", "bind", "cheating", "cheated", "affair", "faithful",
    "unfaithful", "another woman", "another man", "secure", "marriage",
    "propose", "engaged", "stay with me", "slipping away",
  ],
  "curse-removal": [
    "generational", "misfortune", "collapse", "undiagnosed", "nightmares",
    "curse", "cursed", "hex", "jinx", "bewitched", "black magic", "witchcraft",
    "bad luck", "nothing goes right", "everything falls apart", "family curse",
    "bloodline", "ancestral curse", "evil eye",
  ],
  "protection-spells": [
    "watched", "relentless", "threatened", "contaminated",
    "protection", "protect", "attack", "attacked", "enemy", "enemies",
    "jealous", "jealousy", "envy", "shield", "safe", "unsafe", "followed",
    "presence", "something in the house", "dreams of being chased",
  ],
  "money-spells": [
    "slips away", "stagnated", "debt", "withheld",
    "money", "financial", "finances", "broke", "poor", "income", "salary",
    "business", "customers", "sales", "job", "unemployed", "redundant",
    "loan", "rent", "bills", "wealth", "prosperity", "contract", "paid",
  ],
  "traditional-healing": [
    "cannot explain", "ancestors", "conceive", "nightmares",
    "healing", "heal", "ill", "illness", "sick", "pain", "tired", "exhausted",
    "fertility", "infertile", "miscarriage", "pregnant", "conceiving",
    "doctors cannot", "doctors can't", "tests came back", "no diagnosis",
    "herbs", "ancestral", "lineage", "clan",
  ],
  "spirit-blessings": [
    "new business", "new job", "new home", "stuck", "before marriage",
    "blessing", "bless", "cleansing", "fresh start", "opening", "launch",
    "moving in", "wedding", "newborn", "baby", "graduation", "travel",
    "visa", "exam", "starting",
  ],
  "voodoo-spells": [
    "legal system failed", "spiritual attack", "break a hex",
    "voodoo", "vodun", "juju", "court", "case", "lawsuit", "police",
    "injustice", "wronged", "cheated me", "stole", "fraud", "scammed",
  ],
};

/** A phrase of two or more words counts for more than a single word. */
function weightOf(term: string): number {
  return term.includes(" ") ? 3 : 1;
}

function normalise(text: string): string {
  return ` ${text.toLowerCase().replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ")} `;
}

export interface ScoreInput {
  /** Everything the visitor typed or picked, joined. */
  text: string;
  /** The service page the gate was opened from, if any. */
  entryService?: ServiceSlug;
  /** Flags raised while qualifying. */
  flags?: BoundaryFlag[];
  /** The model's suggestion, used only to break a tie. */
  assistService?: ServiceSlug;
}

export interface Scored {
  slug: ServiceSlug;
  score: number;
}

/** Visible for tests: the raw table behind the pick. */
export function scoreServices(input: ScoreInput): Scored[] {
  const haystack = normalise(input.text);
  const scores = new Map<ServiceSlug, number>();

  for (const service of services) {
    let score = 0;
    for (const term of TERMS[service.slug] ?? []) {
      if (haystack.includes(` ${term} `) || haystack.includes(`${term} `)) {
        score += weightOf(term);
      }
    }
    scores.set(service.slug, score);
  }

  // Arriving from a service page is itself evidence, but weaker than what the
  // visitor actually described: it is worth two single words, so three or more
  // words of their own always wins.
  if (input.entryService) {
    scores.set(input.entryService, (scores.get(input.entryService) ?? 0) + 2);
  }

  return [...scores.entries()]
    .map(([slug, score]) => ({ slug, score }))
    .sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug));
}

/**
 * Pulls the clause that earned the pick, so the recommendation can quote the
 * visitor rather than describe them. Falls back to the service's own "who it
 * suits" line, which is already safe to quote back (`01-services.md`).
 */
function because(slug: ServiceSlug, situation: string, outcome: string): string {
  const terms = TERMS[slug] ?? [];
  for (const source of [situation, outcome]) {
    const sentences = source.split(/(?<=[.!?])\s+|\n+/).filter(Boolean);
    for (const sentence of sentences) {
      const hay = normalise(sentence);
      const hit = terms.find(
        (t) => t.includes(" ") && (hay.includes(` ${t} `) || hay.includes(`${t} `))
      );
      if (hit && sentence.trim().length <= 160) return sentence.trim();
    }
  }
  const service = serviceBySlug(slug);
  return service?.suits[0] ?? "";
}

/**
 * The single recommendation. Returns null when nothing scored and there is no
 * entry service, which is the honest answer: the practitioner picks it in
 * conversation rather than the gate guessing.
 */
export function recommend(
  input: ScoreInput & { situation?: string; outcome?: string }
): Recommendation | null {
  const flags = input.flags ?? [];
  const consentBoundary =
    flags.includes("harm-others") || flags.includes("control-others");

  // 05-boundaries.md: decline that framing and offer protection work instead.
  // This is not a tie-break, it is a rule, so it runs before scoring is read.
  if (consentBoundary) {
    const protection = serviceBySlug("protection-spells")!;
    return {
      slug: protection.slug,
      name: protection.name,
      path: protection.path,
      price: protection.priceFrom,
      timescale: protection.timescale,
      because:
        "work that addresses your own position rather than another person's choices",
    };
  }

  const ranked = scoreServices(input);
  const top = ranked[0];
  if (!top || top.score === 0) return null;

  // A tie is a real tie only when the model agrees with one of the leaders.
  let slug = top.slug;
  const tied = ranked.filter((r) => r.score === top.score).map((r) => r.slug);
  if (tied.length > 1 && input.assistService && tied.includes(input.assistService)) {
    slug = input.assistService;
  }

  const service = serviceBySlug(slug);
  if (!service) return null;

  return {
    slug: service.slug,
    name: service.name,
    path: service.path,
    price: service.priceFrom,
    timescale: service.timescale,
    because: because(service.slug, input.situation ?? "", input.outcome ?? ""),
  };
}
