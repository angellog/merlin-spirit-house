# Merlin Spirit House — design system

Locked by the Hallmark redesign of December 2026. Every page in this repository
reads this file; pages share theme, type and accent and differ only in shape.
The stamp at the top of `src/app/globals.css` is the record of the run.

| | |
|---|---|
| **Theme** | Loom, ecru colourway (Hallmark v2.0.0, deal 1/3, seed `traditional-spiritual-healer-kampala-b336·5249cdfb·2026-12-07·r0`) |
| **Genre** | editorial |
| **Axes** | light paper / roman serif display / cool accent |
| **Posture** | committed — the indigo band carries a surface, the accent stays a signal elsewhere |
| **Job** | book: a private consultation |
| **Draw** | `e3a157` |

## Why this, and not the dark one

The site this replaced was gold on near-black, with a tracked-caps eyebrow, a
gradient headline and a pulsing green bubble. That is the house style of every
fraudulent spell-caster page on the internet, and the audience this practice
sells to — Britain, Ireland, France, Germany, the Netherlands — has usually met
two of them before it meets this one. The practice's own knowledge base
(`content/knowledge/`) is far more honest than that design was: it forbids
guaranteed outcomes, forbids manufactured urgency, and tells an operator to stop
selling and give out a crisis line when someone is in danger.

The redesign makes the surface match the substance. Ecru paper, a book serif, a
single indigo, the practice's own photographs in daylight, and the limits of the
work printed on the home page where a sceptic will find them.

## Tokens

`src/app/tokens.css` is the source of truth; `src/app/base.css` holds the rules
the Hallmark Floor already decided. Both are imported by `src/app/globals.css`
under `@import "tailwindcss"`. Tailwind v4 turns every `@theme static` token
into a utility (`bg-paper`, `text-ink`, `font-display`), so components name
tokens and never literals.

| Role | Token | Value |
|---|---|---|
| Paper | `--color-paper` / `-2` / `-3` | ecru, a step, then sand |
| Ink | `--color-ink` / `-ink-2` / `--color-muted` | warm near-black down to a muted grey |
| Rules | `--color-rule` (hairline), `--color-rule-ink` (2px) | |
| Accent | `--color-accent` / `-2` / `-ink` / `--color-focus` | deep indigo |
| Care | `--color-care` | the ground under a safeguarding reply |
| Display | `--font-display` | Libre Caslon Display 400 |
| Body | `--font-body` | Hanken Grotesk 400 / 500 |
| Outlier | `--font-outlier` | DM Mono, measured figures only |

Three weights in running use: Caslon 400, Hanken 400 and 500.

## Rules of the house

1. **Caslon never sets below 32px.** Item titles and anything smaller take
   Hanken 500 (`.title-body`). Its hairlines break up at small sizes.
2. **No label in tracked capitals, anywhere.** Labels, captions, table heads,
   tags and nav links are Hanken 500, one step down, sentence case, untracked.
3. **No eyebrow.** A section opens with its heading, a rule, a change of paper
   or nothing. `craft.md` § 7 has the twelve ways in.
4. **Indigo is a fill or a line**, never a wash or a tint on the ecru: the
   primary control, one band, the focus ring, an underline on hover. There is
   no second signal colour. The control that opens WhatsApp is the indigo
   primary carrying the WhatsApp mark: the glyph is the trademark and does the
   recognising, and a green pill is the single loudest signal the old site
   shared with every fraudulent page in the category.
5. **Square everywhere.** Radius 0 on wells, photographs, inputs and controls.
   Depth is a paper step; nothing casts a shadow.
6. **Photographs are the practice's own**, close, in available light, with
   Loom's treatment (`saturate(.88) contrast(.96)`), an inset ink keyline and a
   caption carrying a fact. No library photographs are used, so the footer
   carries no credit line.
7. **Nothing moves except state**, plus one reveal per page that is visible by
   default and off under reduced motion.
8. **No invented fact.** Numbers, quotes and timescales come from
   `content/knowledge/knowledge.json` or they are absent.

## Shapes per route

Pages share the system and differ only in shape.

| Route | Shape | Hero |
|---|---|---|
| `/` | Conversational FAQ | Counter — the gate, open and asking |
| `/<service>/` | Conversational FAQ | Ledge |
| `/pricing/` | Catalogue of four tiers as ruled rows | Banner |
| `/consultation/` | Form | Counter — the gate |
| `/contact/` | Form | Banner |
| `/about/` | Long Document | Ledge |
| `/testimonials/`, `/faq/`, `/blog/` | Index | Banner |
| `/privacy-policy/`, `/disclaimer/`, `/thank-you/` | Long Document | Banner |

## Chrome

- **Nav:** a banner over a bar that retracts on scroll. The banner carries the
  one line a visitor needs before anything else (the free first conversation and
  the hour it is in Kampala); the bar carries the destinations and one action.
- **Footer:** a mast — the wordmark large over the links, the legal line under a
  hairline.

## The gate

The site's signature and the reason the shape is a conversation. Every WhatsApp
affordance opens `src/components/gate/` instead of `wa.me`. See
`docs/the-gate.md` for the state machine, the safeguarding rules and the
handoff. Its own surface follows this system exactly: ecru paper, indigo
primary, square, Hanken for the conversation and Caslon for the one head.
