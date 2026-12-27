import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

/**
 * The site may not promise an outcome.
 *
 * `content/knowledge/05-boundaries.md` forbids a guaranteed outcome, a cure,
 * a legal or financial result, harm to another person, and a timescale given
 * as a commitment. Every page carries a banner saying the first conversation
 * promises nothing.
 *
 * The redesign rewrote the headings and the closings and missed the long
 * prose bodies, which kept the original promotional copy — 51 violations
 * across 10 pages, live, contradicting the banner above them. This test is
 * why that cannot happen again quietly.
 *
 * Each pattern matches a CONSTRUCTION, not a word, the same way the
 * safeguarding rules do. Timing the work is allowed and expected ("the
 * ritual is performed within a day or two"); timing a RESULT is not.
 */

const PAGES = "src/app/(site)";

const BANNED: [string, RegExp, string][] = [
  [
    "a guaranteed outcome",
    /\b(?:the (?:attacks|threat)|coldness and distance|the wandering eye)\s+(?:cease|dissolve|stops|neutralizes)\b/i,
    "state what the work is, not what it will do",
  ],
  [
    "a guaranteed outcome",
    /\byou are (?:not just freed|shielded|never left (?:unprotected|wondering|alone|to wonder))\b/i,
    "do not promise a state the practitioner cannot verify",
  ],
  [
    "a guaranteed outcome",
    /\b(?:attacks?|symptoms?|nightmares?|problems?)\s+(?:typically\s+)?(?:cease|stop|end|lift|disappear)\b/i,
    "state what the work is, not what it will end",
  ],
  [
    "covert work on a third party",
    /\battribute their feelings to their own emotions\b/i,
    "the practice does not work on someone who has not been told",
  ],
  [
    "a result on a timescale",
    /\b(?:results?|changes?|shifts?|improvement)\s+(?:typically\s+)?(?:manifest|appear|show|follow|begin)\w*\s+within\b/i,
    "time the work, never the result",
  ],
  [
    "a result on a timescale",
    /\b(?:most|many) clients (?:begin to (?:feel|notice)|feel an immediate|experience an immediate|report (?:feeling|receiving))\b/i,
    "what other clients felt is not a forecast for this one",
  ],
  [
    "a manufactured pattern of proof",
    /\bclients? reports? consistently describe\b/i,
    "a list of signs teaches the reader what to count as confirmation",
  ],
  [
    "a cure or medical claim",
    /\b(?:physical symptoms|symptoms) that resisted medical treatment\b/i,
    "no claim about illness or treatment",
  ],
  [
    "a cure or medical claim",
    /\bcures?\s+(?:your|his|her|the)\s+(?:cancer|hiv|diabetes|illness|disease|tumou?r)\b/i,
    "no claim to cure anything",
  ],
  [
    "work aimed at another person",
    /\b(?:punish a wrongdoer|to punish\b(?!ing)|retribution when someone)\b/i,
    "the practice declines work meant to harm; the gate refuses it too",
  ],
  [
    "covert work on a third party",
    /\bnever to a spell\b|\bthe work is invisible to the untrained eye\b/i,
    "the practice does not work on someone who has not been told",
  ],
  [
    "a claimed success record",
    /\b(?:thousands of|with (?:confirmed|consistent)) (?:\w+ )?(?:spells|results|bindings)\b/i,
    "no record exists that could support a success rate",
  ],
  [
    "a boast about volume",
    /\bI have (?:healed|reunited|helped) thousands\b|\bthousands of (?:separated lovers|readings)\b/i,
    "no count exists; the practice keeps no such record",
  ],
  [
    "an absolute claim about the work",
    /\b(?:no enemy can penetrate|it stays broken|can never return|cannot be broken|I make them untouchable)\b/i,
    "nothing here is absolute, and saying so is unfalsifiable",
  ],
  [
    "a claim against medicine",
    /\bmodern medicine cannot (?:explain|cure)\b|\bconditions that modern medicine struggles with\b|\bI am the healer you need\b/i,
    "the practice is complementary to medical care and never a substitute",
  ],
  [
    "proof by assertion",
    /\bthe results speak for themselves\b|\bresults that defy explanation\b|\bresults they can see and feel\b/i,
    "assertion is not evidence, and the site does not pretend otherwise",
  ],
  [
    "blaming the client for failure",
    /\bif you weaken your own shield through fear\b|\byour (?:fear|doubt) (?:compromises|weakens)\b/i,
    "never make the practitioner right whatever happens",
  ],
];


/**
 * Saying a thing and refusing it read the same to a regex. "I do not take on
 * work meant to punish anyone" is the page declining the very construction
 * the rule is looking for, and it is exactly the copy this test is meant to
 * protect — so a match inside a clause that was already negated does not
 * count. Same reasoning as the negation guard in `src/lib/gate/safety.ts`.
 */
const CLAUSE_BREAK = /[.!?;]|\b(?:but|although|though|however)\b/gi;
const CLAUSE_END = /[.!?;]/;

/**
 * A refusal is the practice saying it will not do a thing. A bare "never" is
 * not one — "you are never left unprotected" is a promise, and an early
 * version of this guard excused it for containing the word. So the pattern
 * requires a declining construction with a subject, not a negative word.
 */
const REFUSAL =
  /\b(?:I|we)\s+(?:do|did|will|would|am|are|have)\s*n(?:o|')?t\b|\b(?:I|we)\s+(?:never|decline|refuse|avoid)\b|\b(?:is|are)\s+what\s+(?:I|we)\s+(?:decline|refuse)\b|\bnot?\s+(?:take|taking)\s+on\b|\b(?:I|we)\s+(?:am|are)\s+not\s+going\s+to\b|\byou\s+will\s+not\s+find\b|\bwill\s+not\s+(?:claim|tell|promise|give|list|do|perform|offer|take)\b|\bdo\s+not\s+(?:do|perform|offer|take|claim|promise)\b/i;

function declined(source: string, index: number): boolean {
  const before = source.slice(Math.max(0, index - 400), index);
  let clauseStart = 0;
  for (const m of before.matchAll(CLAUSE_BREAK)) {
    clauseStart = (m.index ?? 0) + m[0].length;
  }
  if (REFUSAL.test(before.slice(clauseStart))) return true;

  // A refusal can sit on either side of the thing refused: "I do not take on
  // work meant to punish" and "work meant to punish ... is what I decline"
  // say the same thing. Look forward to the end of the clause too.
  const after = source.slice(index, index + 400);
  const end = after.search(CLAUSE_END);
  return REFUSAL.test(after.slice(0, end === -1 ? after.length : end));
}


/**
 * Client testimonials are excluded from these checks, deliberately and by
 * the practice owner's decision.
 *
 * They do contain what the rules above forbid everywhere else — specific
 * outcomes on specific timescales ("returned within three weeks", "the
 * nightmares stopped completely"). That was raised and the owner chose to
 * keep the page as it stands, with the disclaimer already beneath it.
 *
 * This exclusion is written down rather than left to chance: before it, the
 * testimonials escaped only because one pattern says `stop` and the quote
 * says "stopped". Tightening any pattern would have failed the build on
 * copy that is there on purpose, and whoever hit it would have had no way to
 * know that. If the owner later supplies consented quotes, or decides the
 * page should meet the same standard as the rest of the site, delete this
 * and the checks cover it like everything else.
 */
const TESTIMONIALS_PAGE = join(PAGES, "testimonials", "page.tsx");
const TESTIMONIAL_BLOCK = /testimonials=\{\[[\s\S]*?\n\s*\]\}/g;

function scannable(page: string): string {
  if (page === TESTIMONIALS_PAGE) return "";
  return readFileSync(page, "utf8").replace(TESTIMONIAL_BLOCK, "");
}

function pagePaths(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...pagePaths(full));
    else if (entry === "page.tsx") out.push(full);
  }
  return out;
}

describe("no page promises an outcome", () => {
  const pages = pagePaths(PAGES);

  it("finds the pages to check", () => {
    assert.ok(pages.length >= 15, `only found ${pages.length} pages`);
  });

  for (const [label, pattern, why] of BANNED) {
    it(`no page contains ${label}`, () => {
      const offenders: string[] = [];
      for (const page of pages) {
        const source = scannable(page);
        for (const match of source.matchAll(new RegExp(pattern, "gi"))) {
          if (declined(source, match.index ?? 0)) continue;
          offenders.push(`${page}: "${match[0]}"`);
          break;
        }
      }
      assert.deepEqual(offenders, [], `${why}\n  ${offenders.join("\n  ")}`);
    });
  }
});

describe("and the pages still say what they do promise", () => {
  const banner = "The first conversation is free, and nothing is promised in it";

  it("the refusal line is still in the source", () => {
    const found = pagePaths("src").some((p) => readFileSync(p, "utf8").includes(banner)) ||
      readdirSync("src/components", { recursive: true })
        .filter((f): f is string => typeof f === "string" && f.endsWith(".tsx"))
        .some((f) => readFileSync(join("src/components", f), "utf8").includes(banner));
    assert.ok(found, "the banner's refusal line has gone missing");
  });
});

/**
 * The blog is where most strangers arrive, and it carried the same copy —
 * plus two things the pages did not: a quoted success rate ("roughly seventy
 * percent"), which `05-boundaries.md` forbids by name, and three posts
 * claiming twenty-five years of practice while the rest of the site says
 * thirteen.
 */
const BLOG_BANNED: [string, RegExp, string][] = [
  [
    "a success percentage",
    /\b(?:roughly |about )?(?:seventy|eighty|ninety|\d{2})\s*(?:percent|per cent|%)\s*(?:of (?:cases|clients))?\b/i,
    "05-boundaries.md forbids success percentages by name",
  ],
  [
    "a years-of-practice figure that contradicts the site",
    /\b(?:twenty-five|fifteen|twenty|thirty)\s+years\s+of\s+(?:practice|experience)\b|\bover\s+(?:twenty-five|twenty|thirty)\s+years\b/i,
    "the site says thirteen years; a second figure makes both unbelievable",
  ],
  [
    "a count of clients",
    /\b(?:thousands|hundreds) of (?:cases|couples|clients|people (?:I|we) have)\b|\b(?:helped|reunited|brought back|healed) (?:thousands|hundreds)\b/i,
    "no record exists that could support a count",
  ],
  [
    "a result on a timescale",
    /\b(?:cleared|resolved|results?|changes?)\s+within\s+\d+\s*(?:to\s*\d+\s*)?(?:hours|days|weeks)\b/i,
    "time the work, never the result",
  ],
  [
    "a diagnosis from a description",
    /\byou are almost certainly (?:dealing with|cursed|under)\b|\bleave no room for doubt\b/i,
    "nobody can know this from a description, least of all a web page",
  ],
];

describe("and the blog does not either", () => {
  const posts = readdirSync("content/blog")
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => join("content/blog", f));

  it("finds the posts to check", () => {
    assert.ok(posts.length >= 8, `only found ${posts.length} posts`);
  });

  for (const [label, pattern, why] of BLOG_BANNED) {
    it(`no post contains ${label}`, () => {
      const offenders: string[] = [];
      for (const post of posts) {
        const source = readFileSync(post, "utf8");
        for (const match of source.matchAll(new RegExp(pattern, "gi"))) {
          if (declined(source, match.index ?? 0)) continue;
          offenders.push(`${post}: "${match[0]}"`);
          break;
        }
      }
      assert.deepEqual(offenders, [], `${why}\n  ${offenders.join("\n  ")}`);
    });
  }

  it("every post still names the practice's own figure, or no figure at all", () => {
    for (const post of posts) {
      const source = readFileSync(post, "utf8");
      const years = [...source.matchAll(/\b(?:over\s+)?([a-z-]+|\d+)\s+years\s+(?:of\s+)?(?:practice|experience|doing this)\b/gi)];
      for (const match of years) {
        const figure = match[1].toLowerCase();
        assert.ok(
          figure === "thirteen" || figure === "13",
          `${post} says "${match[0]}" — the site says thirteen`,
        );
      }
    }
  });
});

/**
 * A guard that excuses sentences needs proving, or it quietly becomes a way
 * of passing. These are the real sentences that were live on the site. Every
 * one must still be caught, and every refusal written to replace them must
 * still be allowed.
 */
describe("the guard itself", () => {
  const ALL = [...BANNED, ...BLOG_BANNED];

  function caught(sentence: string): boolean {
    for (const [, pattern] of ALL) {
      for (const m of sentence.matchAll(new RegExp(pattern, "gi"))) {
        if (!declined(sentence, m.index ?? 0)) return true;
      }
    }
    return false;
  }

  const WAS_LIVE = [
    "Client reports consistently describe three signs of protection taking effect.",
    "Active attacks typically cease within days.",
    "You are never left unprotected at any stage of the process.",
    "Most clients begin to feel improvement within the first week.",
    "Physical symptoms that resisted medical treatment begin to ease.",
    "Vodun can be directed toward justice and retribution when someone has caused genuine harm.",
    "The person simply feels drawn to you. They attribute their feelings to their own emotions, never to a spell.",
    "I have performed thousands of binding spells with confirmed results over 13 years of practice.",
    "If you weaken your own shield through fear, doubt, or exposure to corrupting influences, the protection is compromised.",
    "In the majority of cases, roughly seventy percent, clients begin to see tangible results.",
    "I have spent over twenty-five years breaking curses that have haunted families.",
    "Most money blockages are cleared within 7 to 14 days of the initial ritual.",
    "If you recognize these patterns in your family, you are almost certainly dealing with a generational curse.",
    "Over twenty-five years, I have brought back thousands of couples.",
  ];

  for (const sentence of WAS_LIVE) {
    it(`still catches: "${sentence.slice(0, 52)}..."`, () => {
      assert.ok(caught(sentence), "this was live on the site and must be caught");
    });
  }

  const REFUSALS = [
    "I do not take on work meant to punish, injure or control anyone.",
    "Work aimed at another person, to punish, injure, compel or control them, is what I decline.",
    "You will not find a success rate on this site, not seventy per cent, not eighty.",
    "I will not claim consistency, or thousands of confirmed results.",
    "I am not going to tell you that results appear within days.",
  ];

  for (const sentence of REFUSALS) {
    it(`allows the refusal: "${sentence.slice(0, 52)}..."`, () => {
      assert.ok(!caught(sentence), "a page declining a thing is not a page offering it");
    });
  }
});
