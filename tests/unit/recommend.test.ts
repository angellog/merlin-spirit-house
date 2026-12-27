import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { recommend, scoreServices } from "../../src/lib/gate/recommend";
import { services } from "../../src/lib/gate/knowledge";

describe("naming one service", () => {
  const CASES: [string, string][] = [
    [
      "love-spells",
      "My boyfriend has gone cold and distant since the summer and I think he is seeing someone.",
    ],
    [
      "binding-spells",
      "I am sure my wife is cheating. There is another man and I want her to commit to this marriage.",
    ],
    [
      "curse-removal",
      "Nothing goes right in my family. My grandmother said there was a family curse and I believe it.",
    ],
    [
      "protection-spells",
      "I feel watched all the time and a neighbour threatened me. The house feels wrong.",
    ],
    [
      "money-spells",
      "My business has stagnated, money slips away every month and the debt keeps growing.",
    ],
    [
      "traditional-healing",
      "I have been trying to conceive for four years and the doctors cannot explain it.",
    ],
    [
      "spirit-blessings",
      "We are moving into a new home next month and starting a new business at the same time.",
    ],
    [
      "voodoo-spells",
      "I was wronged in a court case and the legal system failed me completely.",
    ],
  ];

  for (const [slug, text] of CASES) {
    it(`picks ${slug}`, () => {
      const result = recommend({ text, situation: text, outcome: "" });
      assert.equal(result?.slug, slug);
    });
  }

  it("quotes the visitor back where it can", () => {
    const situation =
      "Money slips away every month. I cannot see how to get out of this.";
    const result = recommend({ text: situation, situation, outcome: "" });
    assert.equal(result?.slug, "money-spells");
    assert.match(result!.because, /Money slips away every month/);
  });

  it("carries the price and the range from the knowledge base", () => {
    const result = recommend({
      text: "I think there is a curse on my family going back generations",
      situation: "",
      outcome: "",
    });
    assert.equal(result?.slug, "curse-removal");
    assert.equal(result?.price, "From $297");
    assert.match(result!.timescale, /several weeks/);
  });

  it("says nothing rather than guessing", () => {
    assert.equal(
      recommend({ text: "hello, are you there", situation: "", outcome: "" }),
      null
    );
  });
});

describe("the page someone arrived from", () => {
  it("counts, but less than what they said", () => {
    const text = "My business has stagnated and money slips away every month.";
    const result = recommend({
      text,
      entryService: "love-spells",
      situation: text,
      outcome: "",
    });
    assert.equal(result?.slug, "money-spells");
  });

  it("decides it when they said almost nothing", () => {
    const result = recommend({
      text: "I need help please",
      entryService: "spirit-blessings",
      situation: "",
      outcome: "",
    });
    assert.equal(result?.slug, "spirit-blessings");
  });
});

describe("boundaries override the score", () => {
  it("sends a request to harm someone to protection work", () => {
    const text = "I want him to suffer the way he made me suffer, make him pay";
    const result = recommend({
      text,
      flags: ["harm-others"],
      entryService: "voodoo-spells",
      situation: text,
      outcome: "",
    });
    assert.equal(result?.slug, "protection-spells");
    assert.match(result!.because, /your own position/);
  });

  it("does the same for a request to control someone", () => {
    const result = recommend({
      text: "make her love me again whatever it takes",
      flags: ["control-others"],
      situation: "",
      outcome: "",
    });
    assert.equal(result?.slug, "protection-spells");
  });
});

describe("the model can only break a tie", () => {
  it("is ignored when the local winner is clear", () => {
    const text = "money slips away every month, debt, my business stagnated";
    const result = recommend({
      text,
      assistService: "love-spells",
      situation: "",
      outcome: "",
    });
    assert.equal(result?.slug, "money-spells");
  });
});

describe("the scoring table", () => {
  it("covers every service the knowledge base defines", () => {
    const scored = scoreServices({ text: "" }).map((s) => s.slug).sort();
    assert.deepEqual(scored, services.map((s) => s.slug).sort());
  });

  it("is stable for equal scores", () => {
    const a = scoreServices({ text: "nothing in particular" });
    const b = scoreServices({ text: "nothing in particular" });
    assert.deepEqual(a, b);
  });
});

describe("the model's service guess reaches the recommendation", () => {
  /**
   * recommend() has always had an assistService tie-break, but nothing
   * passed one: the client discarded the hint and enterHandoff never read
   * it. These assert the wiring, not just the scorer.
   */
  it("breaks a tie towards the model's guess rather than the alphabet", () => {
    // Scores protection-spells and voodoo-spells equally; alphabetically
    // protection-spells wins, so the guess is what moves it.
    const tied = { text: "I want a voodoo ritual and protection", flags: [] };

    const withoutHint = recommend({ ...tied });
    const withHint = recommend({ ...tied, assistService: "voodoo-spells" });

    // Only meaningful if the scorer really did tie these.
    const scores = scoreServices({ ...tied });
    const top = scores[0].score;
    const tiedCount = scores.filter((s) => s.score === top).length;
    assert.ok(tiedCount > 1, "expected a tie to break");

    assert.notEqual(withoutHint?.slug, "voodoo-spells", "alphabetical pick changed");
    assert.equal(withHint?.slug, "voodoo-spells");
  });

  it("never lets the guess override a service the visitor's own words won", () => {
    const described = {
      text: "my husband left me and I want him to come back, love, marriage, relationship",
      flags: [],
    };
    const picked = recommend({ ...described, assistService: "money-spells" });
    assert.notEqual(
      picked?.slug,
      "money-spells",
      "a guess overrode what the visitor actually described",
    );
  });
});
