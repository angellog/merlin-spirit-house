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
    /\byou are (?:not just freed|shielded|never left (?:unprotected|wondering|alone))\b/i,
    "do not promise a state the practitioner cannot verify",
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
const REFUSAL = /\b(?:not|never|no|decline[sd]?|refuse[sd]?)\b|\bn'?t\b/i;

function declined(source: string, index: number): boolean {
  const before = source.slice(Math.max(0, index - 400), index);
  let clauseStart = 0;
  for (const m of before.matchAll(CLAUSE_BREAK)) {
    clauseStart = (m.index ?? 0) + m[0].length;
  }
  return REFUSAL.test(before.slice(clauseStart));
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
        const source = readFileSync(page, "utf8");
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
