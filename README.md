# Merlin Spirit House

The website of a traditional spiritual practice in Kampala, which takes
private consultations mostly from clients in Britain, Ireland and western
Europe.

Next.js 16 (App Router, Turbopack), Tailwind v4, optional Sanity CMS,
deployed as a standalone Node build.

## The two things that make this site what it is

**The gate.** No link on this site goes to `wa.me`. Tapping any WhatsApp
affordance opens a conversation that asks the five questions the practice's
own playbook says a first exchange should ask, screens every answer for the
situations it must not sell to, and only then hands over the WhatsApp link
with the whole brief already written. See [`docs/the-gate.md`](docs/the-gate.md).

**One source of truth for every claim.** Prices, timescales, services and
limits all come from [`content/knowledge/knowledge.json`](content/knowledge/),
which is also what a human operator answers from. The website cannot quote a
figure the operator would not. Changing a price is a content edit, not a code
change.

## Running it

```bash
npm ci
cp .env.example .env.local     # fill in at least the five marked REQUIRED
npm run dev                    # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | development server |
| `npm run build` | production build, then the sitemap |
| `npm start` | serve the build the way production does |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | eslint |
| `npm test` | 210 unit tests, Node's own runner |
| `npm run test:e2e` | 212 Playwright checks against a production build |

The unit tests need no browser and no network. The end-to-end suite builds
the site and drives it at desktop and phone sizes; it is the only place the
safeguarding behaviour is checked in a real browser, so run it before any
release. `.github/workflows/ci.yml` runs all five on every pull request.

`npm start` runs `scripts/serve-standalone.sh`, not `next start`. The build
sets `output: "standalone"`, and `next start` refuses to serve that tree — it
warns and then returns 500 for every CSS and JS chunk, so the site comes up as
unstyled HTML. The script copies `.next/static` and `public/` into
`.next/standalone/` and runs the server Next generated there, which is exactly
what the host runs. Serve the build any other way at your own risk.

## Layout

```
content/
  knowledge/     what the practice may say: services, prices, limits
  blog/          eight articles as MDX
src/
  app/(site)/    every public route
  app/(studio)/  the Sanity studio at /studio
  app/tokens.css the design system's tokens
  app/base.css   the element rules the design system fixes
  components/
    gate/        the conversation that stands in front of WhatsApp
    home/        the home page's eight sections
  lib/gate/      the gate's logic: machine, safety, recommend, handoff
  sanity/        schema and client
docs/
  the-gate.md          how the gate works and how to change it
  launch-runbook.md    everything between this branch and a live site
  redesign-handoff.md  what the December 2026 redesign changed, and why
design.md        the locked design system every page reads
```

## Design

The surface is a Hallmark v2.0.0 build in the Loom theme, locked in
[`design.md`](design.md). The decisions it took are stamped in the first
lines of `src/app/globals.css`, and the skill itself is vendored at
`.claude/skills/hallmark` so the system can be re-linted:

```bash
node .claude/skills/hallmark/scripts/sloplint.mjs src --genre editorial \
  --render --url http://localhost:3000/
```

Three rules do most of the work: every colour and face goes through a token,
no label is ever set in tracked capitals, and nothing on the page claims an
outcome.

## Content

Pages read from Sanity when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set and fall
back to the bundled MDX in `content/` when it is not, so the site builds and
runs with no CMS at all.

## Deploying

`next.config.ts` emits a standalone build with trailing slashes.
[`CPANEL-LAUNCH.md`](CPANEL-LAUNCH.md) covers the shared-hosting path and
`scripts/package-cpanel.sh` builds the bundle. The full checklist, including
the five decisions that have to be made before launch, is in
[`docs/launch-runbook.md`](docs/launch-runbook.md).
