# The gate

Every WhatsApp affordance on this site opens a conversation instead of a
`wa.me` link. The practitioner's number is reached only after five questions
have been answered, and a visitor who discloses something the practice must
not sell to is never given it at all.

This document is for whoever maintains it. For what the practice is allowed
to say, read `content/knowledge/` first; this code implements that file.

## Why

`content/knowledge/03-qualifying.md` already describes the first exchange a
human operator is supposed to have: five questions, asked conversationally,
with the boundary table in `05-boundaries.md` checked before anything is
quoted. The old site skipped all of it and dropped people straight into
WhatsApp with "Hello, I found your website and need spiritual help", so every
one of those exchanges had to start from nothing.

The gate runs that first exchange on the website. By the time the
practitioner's phone buzzes, stage two of the WhatsApp playbook has already
happened.

## The shape of it

```
src/lib/gate/
  types.ts       every type; no logic
  knowledge.ts   a typed view over content/knowledge/knowledge.json
  script.ts      the words: the opener, the five questions, the terminals
  safety.ts      the safeguarding rules and the helplines
  recommend.ts   deterministic keyword scoring over the eight services
  machine.ts     the reducer: createGate, advance, currentPrompt, progress
  handoff.ts     the lead record and the WhatsApp message
  validate.ts    the validator between the model and the visitor
  assist.ts      the optional model layer (server only)

src/components/gate/
  GateRoot.tsx          mounts the provider, the dock and the panel site-wide
  GateProvider.tsx      holds the one conversation; sessionStorage; analytics
  GateConversation.tsx  the transcript, the composer and the three terminals
  GateInline.tsx        the hero mount (home and /consultation/)
  GatePanel.tsx         the dialog mount (everywhere else)
  GateTrigger.tsx       every button that opens it
  GateDock.tsx          the persistent affordance

src/app/(site)/api/gate/
  reply/route.ts   the optional model call
  lead/route.ts    delivery of a qualified enquiry, once, after consent
```

`machine.ts` is a pure reducer. No network, no DOM, no clock of its own, so
the whole funnel is testable as data (`tests/unit/machine.test.ts`).

## The conversation

| Step | Question | Input |
|---|---|---|
| `situation` | What has been happening? | free text, 20 characters minimum |
| `duration` | How long has it been going on? | five choices or free text |
| `tried` | What have you already tried? | five choices or free text |
| `others` | Is anyone else involved? | five choices or free text |
| `outcome` | What would a good outcome look like for you? | free text, 10 minimum |
| `region` | Where are you writing from? | twelve regions, Europe first |
| `name` | What should he call you? | free text |
| `consent` | Send it, and open WhatsApp | yes or no |

Three terminals:

- **`handoff`** — one service named, its "from" price, a range from past
  work, and the WhatsApp link with the whole brief prefilled.
- **`care`** — a safeguarding stop. No service, no price, no link.
- **`nurture`** — they declined, stopped, or wrote almost nothing. No link;
  the contact form and the pricing page instead.

## Safeguarding, which comes first

Every free-text answer is screened before anything else happens to it, and
before validation, so a disclosure too short to pass the minimum still stops
the conversation.

| Flag | Severity | What happens |
|---|---|---|
| `crisis` | stop | Crisis reply and the helplines. No selling. |
| `medical-emergency` | stop | Emergency services. No selling. |
| `stop-treatment` | stop | Complementary, never a replacement. No selling. |
| `abuse` | stop | Police or a support service first. No selling. |
| `minor` | stop | Declined. Adults only. |
| `harm-others` | redirect | Declined on the spot; the conversation continues and the recommendation becomes protection work. |
| `control-others` | redirect | The same. |

The patterns in `safety.ts` match constructions, not words, because a false
positive tells a frightened person their words were read as something they
did not say. `tests/unit/safety.test.ts` asserts both directions: seventeen
real disclosures fire, and fifteen sentences that merely contain the same
words ("this job is killing me", "break the curse that is on my family") do
not.

### The helplines

Checked against the services' own published numbers in December 2026:
Samaritans 116 123 (UK and Ireland), 988 (US and Canada), Lifeline 13 11 14
(Australia), 112 (EU emergency), findahelpline.com elsewhere.

**Re-check these every six months**, and immediately if a country in
`knowledge.json`'s `serves` list is added. A wrong number here is the most
harmful bug this repository can ship.

## The model layer is optional, and can only add

With no `ANTHROPIC_API_KEY` the gate runs entirely scripted and every
question, every order and every terminal is identical. With a key, one call
per answer may add exactly three things:

1. **One acknowledging sentence.** Validated by `validate.ts` before the
   visitor sees it: no question, at most 24 words, and rejected outright if it
   contains a guarantee, a promise, a price, a timescale, a diagnosis, urgency
   or a claim to be the practitioner. A rejected sentence becomes silence,
   which is always safe.
2. **A safeguarding flag the patterns missed.** Additive only: a model can
   stop the funnel, never restart it.
3. **A tiebreak** between two services with identical local scores.

The scripted turn is applied immediately, so the visitor never waits on the
network. The model's answer is applied afterwards if the conversation has not
already moved past it.

`GATE_MODEL` selects the model; the default is `claude-opus-5-5`. For a
public page taking unknown traffic, `claude-haiku-5-5` is a tenth of the
input price and ample for one sentence.

## What is stored, and when

Nothing leaves the browser until the visitor presses the consent button.

- While answering: the state sits in `sessionStorage` under
  `msh.gate.draft.v1`, so moving between pages does not lose it. Closing the
  tab does.
- On consent: the lead is POSTed once to `/api/gate/lead`, which emails it
  through the same Resend configuration the contact form uses, and the same
  answers are carried into the WhatsApp message.
- A `care` terminal never posts anything.

`/privacy-policy/` describes all of this in the words a visitor reads. If you
change the flow, change that page in the same commit.

## Rate limits

In-process, fixed window, keyed by IP (`src/lib/rate-limit.ts`):

| Endpoint | Limit |
|---|---|
| `/api/gate/reply` | 12 per minute |
| `/api/gate/lead` | 4 per ten minutes |

The IP is used as a key and never stored. This holds for the single Node
process the cPanel deployment runs. **Behind more than one instance each
would keep its own count and the effective limit would multiply**; swap the
map for a shared store before scaling out.

## Analytics

GA4 events, only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set:
`gate_open`, `gate_step`, `gate_declined`, `gate_qualified`, `gate_handoff`,
`gate_care`, `gate_abandoned`. The funnel worth watching is
`gate_open → gate_step(outcome) → gate_qualified → gate_handoff`.

`gate_care` is not a lost sale. It is the gate doing the thing it was built
for, and the number should be read that way.

## Changing the questions

Edit `script.ts`. `STEP_ORDER` drives everything else, and
`tests/unit/machine.test.ts` walks whatever order it finds. Adding a step
means adding it to `STEP_ORDER`, `Answers`, and `promptFor`; the machine, the
progress line and the lead record follow.

Raising or lowering a price, or changing a timescale, is **not** a code
change: edit `content/knowledge/knowledge.json` and the site, the gate and
the WhatsApp operator all move together.
