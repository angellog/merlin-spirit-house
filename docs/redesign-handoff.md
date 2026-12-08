# Hallmark redesign handoff

```
Redesign  full · 19 routes · Hallmark v2.0.0 · theme Loom (ecru)
Before    367 FAIL · 46 REFLEX · 49 WARN
After     2 FAIL (both false; see Kept) · 0 REFLEX · 3 WAIVED · 1 DISMISSED
Kept      19/19 routes · 5/5 contact fields · the anchor · every price,
          timescale, service and testimonial, all asserted live by
          tests/e2e/kept.spec.ts (66 checks, passing)
Changed   the system and the composition: tokens, type, chrome, every page
Dropped   the wa.me deep links, the tel: links, JivoChat, the invented
          AggregateRating, and nine components the redesign replaced
Yours     3 claims kept as found and listed below to verify
Compare   .hallmark/compare.html (before and after, side by side; the
          .hallmark folder is a local run artefact and is not committed)
```

## The read, before anything was changed

**What the page was for.** A traditional healer taking private consultations
from people in distress, most of them abroad. One action: start a
conversation.

**What worked and stayed.** The practitioner is a real person with real
photographs of real work. The knowledge base in `content/knowledge/` is
unusually honest for this trade, and the price ladder (free consultation
first, "from $97", "from $297", custom) is the right commercial structure.
All of it is kept, verbatim where it is a fact.

**What read as generated.** Every tell at once: a tracked-caps eyebrow with
✦ glyphs either side of the headline, gradient-filled display type, emoji as
icons, uppercase tracked buttons, four weights in running use, 36px section
heads under an 88px hero head, a marquee of six unattributed testimonials,
four equal pricing cards with a "Most Popular" ribbon, and a gold-on-black
palette that is the house style of every fraudulent spell-caster page on the
internet.

**What was broken.** Horizontal scroll at 320 and 375 (scrollWidth 4,972 at
320). Focus rings at 1.12:1, invisible to a keyboard user. 33 uses of
`transition: all`. An infinite marquee with no pause. The hero overrunning
1920×1080. 49 contrast failures. A JivoChat dependency that was dead without
a widget ID and loaded a third-party script on every page for EU visitors.

## The argument the redesign makes

The audience is Britain, Ireland and western Europe, and it has usually met
two frauds before it meets this practice. The old design asked that audience
to trust gold-on-black occult theatre. The knowledge base behind the site was
already far more honest than its surface.

So: ecru paper, a book serif, one deep indigo, the practice's own
photographs in daylight, and the limits of the work printed on the home page
where a sceptic will find them. The signature is the gate: the practice's own
five qualifying questions, open in the hero, asked before anyone is handed a
phone number.

## Picks

- **Shape** · Conversational FAQ. The draw dealt Split Studio; its own file
  says to avoid that shape for photographic and narrative brands, and this is
  both. Conversational FAQ is specified for "products that meet scepticism"
  and "regulated fields", which is exactly the prompt, and its hero asks the
  first question, which is literally what the gate does.
- **Theme** · Loom, ecru (dealt 1/3). Cloth photographed in window light,
  thin rules, Caslon over Hanken Grotesk, one indigo. Clears Almanac (its
  mono figures and charts want data this prompt has none of) and Studio (a
  design-studio specimen).
- **Hero** · Counter on `/` and `/consultation/`, Ledge on the service pages
  and `/about/`, Banner on the rest.
- **Chrome** · nav: a banner over a bar that retracts on scroll. footer: a
  mast.
- **Signature** · the gate, open and already asking, as the hero's visual.
- **Material** · real: thirteen years, Kampala, the four price tiers, the
  four timescale ranges, the eight services, the six published limits ·
  pictures: three of the practice's own photographs (hands and the divination
  set, the shrine interior, an offering bowl) · absent: a photograph of the
  practitioner, any metric, any verified testimonial.
- **Imagery** · photographs, the practice's own 3. No library photographs
  were used, so the footer carries no credit line.
- **Sweep** · Floor 0 FAIL · Reflex 0 · 2 waived (44a, 44c; 2b was removed rather than waived
  when the last gradient went) · 1 dismissed (23) · finish review: `fix`,
  eight findings, all eight taken (below).

## Copy changed, line by line

Every line here failed either a Hallmark copy gate or the practice's own
rules in `content/knowledge/05-boundaries.md`. Nothing else was reworded.

### The eight service closings (manufactured urgency, two outcome promises)

| Page | Was | Now |
|---|---|---|
| love-spells | "Ready to Begin? Your Love Life Can Change Today." / "Do not let another day pass in heartbreak…" | "Say what happened, in your own words" |
| binding-spells | "Do Not Let What Is Yours Slip Away. Bind It Now." / "…the time to act is now" | "Before anything is bound, a conversation" |
| curse-removal | "You Were Not Born to Suffer…" / "Curses do not fade with time — they strengthen… If a curse is found, I break it — completely, permanently" | "Nobody can tell you from a message" |
| protection-spells | "Do Not Wait for the Next Attack." / "Spiritual attacks do not stop on their own — they escalate." | "Tell him what you have been feeling" |
| money-spells | "Abundance Awaits You." / "Your financial breakthrough is closer than you think." | "Money work begins with the facts" |
| traditional-healing | "The herbs are ready. The spirits are listening." | "Alongside a doctor, never instead" |
| spirit-blessings | "Open Your Life to Divine Favour." | "Tell him what is beginning" |
| voodoo-spells | "The spirits do not forget, and neither should you." | "No work is taken against anyone" |

### The eight service headlines (outcome promises in the H1 and the title tag)

`Love Spells That Work — Bring Back Your Lost Lover Today` → `Love spells, and
what they cannot do` · `Binding Spells That Work` → `Binding spells, and the
question of consent` · `Break Free from Spiritual Bondage Forever` → `Curse
removal, and why nobody can diagnose you` · `Defend Against All Attacks` →
`Protection work for people who feel watched` · `Money Spells That Work` →
`Money spells, and no financial advice` · `Healing That Cures the Root` →
`Traditional healing, alongside a doctor` · `Open the Doors of Your Destiny` →
`Spirit blessings for something beginning` · `Power That Commands` → `Voodoo
spells, and nothing against anyone`. Each subheading and meta description was
rewritten to match.

### Three FAQ answers (success rates)

"a skilled practitioner can achieve remarkable results in the vast majority
of cases", "for the vast majority of situations, remote work is equally
effective", and "the vast majority of clients experience meaningful, often
dramatic results" are all gone. `05-boundaries.md`: "no success percentages".

### Three confidentiality over-claims

`/about/` said privacy was "sacrosanct… not merely policy, it is spiritual
law"; `/consultation/` said nothing was "stored in insecure systems"; the old
privacy policy said data was "stored securely". The disclaimer the business
already publishes says the opposite: it "cannot guarantee the security of
information transmitted over the internet". All three now say that.

### One Open Graph line

"Ancient Power. Real Results." was a guaranteed outcome in the one asset that
travels furthest. The card now carries the practice's name and "The first
conversation is free, and nothing is promised in it".

### One factual correction

`/about/` said "decades of practice". It is thirteen years, which is what
every other page and the environment say.

## Structured data

- **Removed** the `AggregateRating` on `/testimonials/`: 4.9 stars from 187
  ratings and 94 reviews, beside eight quotes, none of it counted. The eight
  `Review` objects went with it; they all carried the same invented
  `datePublished`, and a business's self-published reviews are not eligible
  for rich results anyway.
- **Moved** the `FAQPage` schema off the home page, which no longer shows an
  FAQ, to `/faq/`, which does.
- **Fixed** the `Person.image` on the home page and `/about/`. It pointed at
  `prof-ndaula-headshot.jpg`, which is a photograph of a smouldering herb
  bowl, not a person.
- **Replaced** `areaServed: "Worldwide"` with the countries the practice
  actually names, read from `knowledge.json`.

## Files

**Deleted** (nine components the redesign replaced, plus two dead helpers):
`home/HeroSection`, `home/SocialProofStrip`, `home/AboutTeaser`,
`home/ServicesGrid`, `home/HowItWorks`, `home/FeaturedTestimonials`,
`home/UrgencyBlock`, `home/FAQPreview`, `home/VideoIntroduction` (never
rendered by any page), `JivochatProvider`, `WhatsAppFloat`,
`MobileStickyBar`, `AnnouncementBar`, `lib/whatsapp.ts`.

`UrgencyBlock` is worth naming on its own: its heading was "The Longer You
Wait, the Harder It Gets", which is the exact tactic the practice's own
boundaries file forbids.

**Renamed**: `public/images/contact/location-exterior.jpg` →
`public/images/practice/hands-and-divination-set.jpg`. It is not a building;
it is the practitioner's hands holding a divination set, and it is the best
photograph in the repository.

**Created**: the gate (`src/lib/gate/*`, `src/components/gate/*`, two API
routes), `src/app/tokens.css`, `src/app/base.css`, `src/components/Icon.tsx`,
`src/lib/rate-limit.ts`, `src/lib/og-palette.ts`, `design.md`, three docs,
and the test suites.

## The two FAIL findings that remain, and why they are false

`sloplint --kept` compares the new source against a record taken before the
redesign, by matching literal strings in the markup.

1. **"fields the page had before and no longer has"** and **"a form lost what
   it had before"**, both on `/consultation/`. The record keys forms by
   index. That page now opens with the gate's composer, so the contact form
   is form 2 there instead of form 1. All five fields (`name`,
   `contactMethod`, `contactValue`, `situation`, `honeypot`) still post to
   `/api/contact/`.

`tests/e2e/kept.spec.ts` asserts this against a running build: every route
answers 200, every route is linked, every field is present on both pages that
carry the form, the `#consultation-form` anchor survives, and the form
actually reaches the API and reports the truth when mail is not configured.
That test is the check that binds; the static comparison is not.

Everything else the record flagged is recorded in the stamp at the top of
`src/app/globals.css` with its reason.

## The finish review

Hallmark's last gate is a critique read in fresh context, by someone who did
not make the thing. It came back `fix`, with eight findings. All eight were
taken; none was waived.

1. **The dock sat on top of the hero's own Send button.** The floating
   WhatsApp dock and the inline gate were both on screen at 375px, and the
   dock covered the control the gate had just asked you to press. Fixed in
   `GateProvider.registerInline`: an IntersectionObserver watches the inline
   gate, and `GateDock` renders nothing while it is on screen. Verified in a
   browser — dock count 0 with the gate in view, 2 after scrolling to y=3000.
2. **One composition, repeated.** Head-left, body-right ran down the whole
   service template. "Who writes about {service}" and the consultation page's
   two middle sections are now full-width head over a two-column body.
3. **The statement was set too narrow**, so it read as a caption rather than
   a statement. `max-w-[34ch]`, `clamp(2rem, 5.5vw, 4rem)`, section-gap
   padding.
4. **The Ledge hero left 380px of nothing at 375px.** Its `min-height` was
   unconditional; it now applies from 64rem up only.
5. **The gate panel was a box with a hole in it** at its resting height.
   44vh → 34vh.
6. **Service rows did not look clickable.** A resting 2px rule under the name
   now says they are.
7. **Two type systems in the prices** — some figures in Caslon, some in
   Hanken. All four are Caslon with tabular figures now, and "Free" is a step
   larger than the rest.
8. **Six section heads that could have sat on any site.** Rewritten from the
   service and the page: "What love spells actually are", "From your first
   message to the work", "What the weeks after look like".

The reviewer also noted the hero no longer named the practitioner. The lead
now reads "Five questions, then WhatsApp with Prof. Ndaula."

Two things were found in the same pass that the reviewer did not raise:

- **The price table was unreadable at 375px** — three columns in 355px, rows
  340px tall. `.table--stack` drops the header to screen-reader-only below
  48rem and lays each row out as name and price on one line with the
  description full-width beneath. The table went from 690px tall to 491px.
- **`npm start` did not serve the real site.** `next start` does not work with
  `output: "standalone"` in Next 16: it warns, then 500s on every chunk, so
  the page came up as unstyled HTML. This mattered more than it sounds —
  every screenshot taken against it, and anyone following the README, would
  have been looking at a site with no CSS and concluded the stylesheet was
  broken. `scripts/serve-standalone.sh` now assembles the tree the way the
  host does, and `npm start` and Playwright's `webServer` both use it.

### What the review said not to touch

The two things it named as the design's argument, and warned against diluting
in any later pass:

- **The gate standing in the hero, where a price and a WhatsApp button
  normally go.** It is the slowest thing on the page and it is the point.
- **The plainness of the refusal copy.** "The first conversation is free, and
  nothing is promised in it" is doing more work than any testimonial on the
  site. It should not be warmed up.

## The accessibility pass

Every route and every state of the gate is audited against WCAG 2.1 A and AA
by `tests/e2e/a11y.spec.ts` — 52 checks across desktop and phone, run in CI.
Axe's "best-practice" rules are deliberately excluded: they are opinions, and
failing a build on one teaches people to ignore the suite.

This matters more here than on most sites. The gate is the only route to a
consultation — there is no phone number and no bare WhatsApp link left
anywhere — so someone who cannot drive the conversation cannot reach the
practice at all.

Three real defects were found and fixed:

1. **The price list was not a list.** `/pricing/` wrapped each `<dt>` two
   divs deep inside the `<dl>`, which breaks the term/definition pairing a
   screen reader reads out. The four tiers were announced as loose text with
   no relationship between a name and its price. The name and the price are
   now one `<dt>`, a direct child of its row.
2. **The transcript could not be scrolled from the keyboard.** The
   conversation scrolls once it is a few turns old, and the scrolling region
   had no `tabindex` — so a keyboard-only user could reach the composer but
   could not scroll back to read what they had been asked. It is focusable
   now, and named, because a focusable region needs a name.
3. **`Person.image` in the structured data pointed at a photograph of hands
   and a divination set.** Schema.org's `Person.image` means a picture of
   that person, and Google renders it as a headshot. Passing off a photograph
   of the work as his likeness is the same kind of claim this redesign spent
   its whole effort removing, so the property is gone until a portrait
   exists.

### And two safeguarding bugs the audit turned up by accident

Typing a crisis disclosure into the gate to audit the reply is how both of
these were found. Neither was introduced by the redesign; both were in the
rules from the start.

- **"I do not want to be alive any more" did not stop the conversation.** The
  rule covered "want to die", "do not want to live" and "better off dead",
  but not "be alive" — one of the commonest ways it is said. Someone
  disclosing suicidal ideation in those words would have been asked the next
  qualifying question. Four more phrasings were added alongside it ("do not
  want to exist", "nothing left to live for", "want to hurt myself").
- **"I do not want to live with him any more" was read as suicidal
  ideation**, and **"I do not want to hurt him, I only want it to stop"** was
  read as a request to harm someone. On a site whose subject is relationships
  ending, both are likely sentences, and both would have told a frightened
  person their words were read as something they did not say. The first was
  an object-attachment bug — "live" takes an object that changes the meaning
  — and is fixed with a lookahead. The second is fixed with a clause-level
  negation guard that applies only to the redirect rules, never to the stop
  rules, because the cost of a miss is not symmetrical.

`tests/unit/safety.test.ts` now carries 18 more cases covering both
directions of all three.

## The runtime sweep

`tests/e2e/clean.spec.ts` loads every route in a real browser and fails on
anything written to the console, any uncaught error, any request that fails,
and any response of 400 or worse. It then walks each page with images to the
bottom to trigger the lazy ones and checks that every `src` on the page
actually answers.

The result is zero: no console errors, no warnings, no failed requests, no
4xx or 5xx, on all twenty routes and through a conversation in the gate, at
desktop and phone width.

It exists because nothing else here would catch a hydration mismatch, an
image whose path lost a directory in a rename, or a font that 404s and falls
back to Times. Those only exist in the browser, at runtime, and are usually
found by a visitor after launch.

The image check asserts that each `src` answers 200 rather than that the
browser has finished decoding it. `complete` and `naturalWidth` race with
lazy loading and with the optimiser resizing a 2048px source on first
request, so they flake without telling you anything a 200 does not.

## The copy the redesign missed

This is the most serious thing found after the redesign shipped, and it was
found by reading the pages rather than the source.

The redesign rewrote the headings, the section structure and the eight
service closings. It did not touch the long prose bodies — the lead
paragraphs, the "what to expect" blocks, the FAQ answers, the "who this is
for" lists and the process steps. Those kept the original promotional copy.

**Fifty-one violations of the practice's own `05-boundaries.md` were live on
ten pages**, underneath a banner on every one of them reading "The first
conversation is free, and nothing is promised in it".

What was there:

- **Guaranteed outcomes.** "Nightmares and night terrors stop completely."
  "Active attacks typically cease within days." "When I break a curse, it
  stays broken." "I make them untouchable." "The wandering eye stops
  wandering."
- **Timescales as commitments.** Results promised within 24 hours, within
  days, within one to three weeks, "full results typically manifest within
  one lunar cycle".
- **Medical claims.** Traditional healing described as "treating physical,
  emotional, and spiritual ailments that modern medicine cannot explain or
  cure", "the most effective approach for conditions that have a spiritual
  root", and — to someone whose doctor has found nothing — "I am the healer
  you need". The boundaries forbid any claim to cure, diagnose or treat.
- **A manufactured pattern of proof.** Seven pages carried "Client reports
  consistently describe three signs of X taking effect", each followed by a
  list. A list like that teaches the reader what to count as confirmation.
- **Work the practice declines, offered for sale.** The voodoo page sold
  retribution ("to punish a wrongdoer", "Vodun can be directed toward justice
  and retribution"), the binding and love pages sold compulsion ("bind your
  lover's loyalty", "commitment and fidelity from someone who resists giving
  it"), and the love page answered "Will the person know a spell was cast on
  them?" with "No... never to a spell." **The gate refuses every one of these
  requests.** The site was declining them in the conversation and selling
  them on the page.
- **Blame pre-assigned to the client.** "If you weaken your own shield
  through fear, doubt, or exposure to corrupting influences, the protection
  is compromised" — an answer that makes the practitioner right whatever
  happens and leaves the client at fault.
- **Claimed success records.** "Thousands of binding spells with confirmed
  results." "I have healed thousands." No such record exists.

All of it is rewritten. The pages now describe what the work is, time the
work rather than the result, state what is not known, name what the practice
declines, and in several places tell the reader to go elsewhere — to a
doctor, or to free debt advice, which the money page now names as better at
its job than this practice is.

### The FAQ

Twenty questions, ten of them rewritten. The worst was question 5 — **"Can
you cast a spell without the other person knowing?"** — answered **"Yes,
most spiritual work does not require the other person's knowledge or
consent."** The gate refuses that request, the service pages now decline it,
and the FAQ was answering it with yes. It now answers no, and says that
distance is not the issue, consent is.

Also rewritten: the claimed success rate ("very high", "significant
improvement in most instances") now says there isn't one and explains what
it would take to know; the confidentiality answer ("never shared, never
compromised") now states the limit the disclaimer already states, that
nothing sent over the internet can be guaranteed and this is not an
encrypted service; "how do I know if I have a curse on me" no longer says a
practitioner can determine it; and the lineage answer no longer compares
itself to a licensed physician, saying instead that there is no regulator,
no register and no qualification anyone could look up.

`tests/unit/promises.test.ts` is the guard. Fifteen construction patterns,
checked against every page, with a clause-level refusal guard so that a page
*declining* a thing does not read as a page offering it — the same technique
as the negation guard in the safeguarding rules. It fails the build, so this
cannot come back quietly.

The guard has a self-test, because a guard that excuses sentences will
otherwise quietly become a way of passing. It feeds the fourteen real
sentences that were live on the site back through the patterns and asserts
each is still caught, and feeds the refusals written to replace them through
and asserts each is still allowed. Writing it found three holes immediately
— including that the refusal guard was excusing "you are never left
unprotected", a promise, because it contained the word "never". A refusal
now has to be a declining construction with a subject, not a negative
word.

A grammar bug surfaced in the same pass: the service template's head read
"What traditional healing actually are". It now agrees with the title.

### The blog, which was worse

The eight posts are where most strangers arrive, and they carried the same
copy plus two things the pages did not.

- **A quoted success rate.** "In the majority of cases — roughly seventy
  percent — clients begin to see tangible results within 7 to 21 days."
  `05-boundaries.md` forbids success percentages by name. To know one, a
  practitioner would have to define success in advance, follow up with every
  client including those who never came back, and count honestly against a
  definition they could not quietly move. Nobody in this trade does that.
- **Three posts claiming twenty-five years** of practice while every other
  page, and `.env.example`, says thirteen. A reader who notices has no reason
  to believe either number.

Two posts were rewritten whole, because the promise was their premise rather
than a line in them:

- **"How Long Do Love Spells Take to Work?"** was a day-by-day forecast of
  another person's behaviour — days 1–5 they think of you, 5–10 small
  contacts, 10–21 a decisive move. It now separates what can honestly be
  timed (the work) from what cannot (anyone's behaviour), and says why the
  schedule version is built the way it is: every item on it is certain to
  occur, so the page can never be wrong.
- **"Signs Your Ex Will Come Back"** taught a grieving person to read dreams,
  coincidences and intrusive thoughts as evidence, had a section explaining
  why some people miss the signs, and closed by selling a spell to accelerate
  the return. A closed loop: the practitioner is right whichever way your
  life goes, and you keep waiting. It now answers the same search honestly —
  those experiences are real, they are not signals, and here is why the lists
  are built that way.

The slugs are unchanged, so nothing that linked to these posts breaks.

The worst single passage on the site was in the generational-curse post: a
list of recurring family illnesses — kidney failure, heart disease, mental
illness, infertility — under the line "If you recognize these patterns in
your family, you are almost certainly dealing with a generational curse." It
now says that those conditions overwhelmingly have medical and hereditary
explanations, that those are the ones to pursue first, and to ask a doctor
specifically about family history.

## What the page would most like next

In order of how much each would improve the site:

1. **A photograph of the practitioner.** One portrait, in daylight, looking
   at the camera. Every slot on the site currently shows the work because
   there is no face to show, and for a sceptical European reader a face is
   worth more than another photograph of the shrine.
2. **Provenance for the eight testimonials.** This was raised during the
   copy pass and the owner chose to keep the page as it stands. The
   testimonials are therefore the one place on the site that still names a
   specific outcome on a specific timescale — "returned within three weeks",
   "three separate clients contacted me within ten days", "the nightmares
   stopped completely" — under a disclaimer saying they are not a guarantee.
   `tests/unit/promises.test.ts` excludes them explicitly and says why, so
   that nobody later trips the build on copy that is there on purpose. What
   would close this: First name, country, month, and
   permission. Without it they are the weakest thing on the site; with it
   they are among the strongest.
3. **Two or three more photographs of work in progress**, shot the way
   `hands-and-divination-set.jpg` was: close, in daylight, no flash. Slots
   that would take them: the home page's close, the service pages' "what to
   expect", and `/about/`.
4. **A short recording of the practitioner speaking**, thirty seconds,
   answering "what will you not do?". It would carry the home page's limits
   section better than type can.
