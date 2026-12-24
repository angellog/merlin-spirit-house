# Google Ads

Written after reading Google's own policy pages, not a summary of blog posts.
Every policy quote below is from `support.google.com/adspolicy` on
24 December 2026. Links are given so they can be re-checked; Google rewrites
these pages without notice.

---

## 1. The headline: there is no ban on this business

A lot of third-party writing claims Google forbids spiritual, psychic or
occult services outright. That is **not** what the policies say. Google
publishes 30 advertising policy categories. The complete list, from the
footer of every policy page:

> Abusing the ad network · Ad format requirements · Ad targeting · Ad
> protections for children and teens · Alcohol · Copyrights · Counterfeit
> goods · Cryptocurrencies and related products · Dangerous products or
> services · Data collection and use · Dating and Companionship · Destination
> requirements · Editorial · Enabling dishonest behavior · Financial products
> and services · Gambling and games · Healthcare and medicines ·
> Inappropriate content · Lead form requirements · Legal requirements ·
> Limited ad serving · Misrepresentation · Other restricted businesses ·
> Prediction Markets · Restricted targeting in Personalized advertising ·
> Political content · Sexual content · Sexual health and wellness ·
> Technical requirements · Trademarks

There is no category for spiritual services. "Other restricted businesses"
([6368711](https://support.google.com/adspolicy/answer/6368711?hl=en)) — the
page where such a restriction would live — was read in full. It covers
government documents, free desktop software, event tickets, third-party tech
support, solicitation of funds, HFSS food, local services, consumer
advisories, call forwarding, bail bonds, dating, and Russia. It does not
mention spiritual, psychic, fortune-telling, astrology, healing or occult
services anywhere.

**So the account is not banned by category. It gets banned by what the copy
claims.** That is a much better position to be in, because claims are
something we control.

### Not the same elsewhere

- **Microsoft Advertising** does restrict psychic/fortune-telling/magic-spell
  content in Audience Ads by name. Do not assume a Google-safe campaign ports
  to Bing.
- **Meta** restricts this unevenly and enforces by reviewer.
- **Türkiye** has ordered suspension of fortune-telling and psychic ads.
- **UK ASA** guidance tells practitioners not to claim they break curses,
  solve all problems or banish evil spirits — relevant because the site
  targets the UK and EU.

---

## 2. The three clauses that actually govern us

### a. Unreliable claims — the one that will disapprove ads

From the Misrepresentation policy
([6020955](https://support.google.com/adspolicy/answer/6020955?hl=en)):

> Making inaccurate claims or claims that entice the user with an improbable
> result (**even if this result is possible**) as the likely outcome a user
> can expect is not allowed.

Read the parenthesis twice. It does not matter whether a client really did
reconcile with their husband. Presenting that as *the likely outcome a user
can expect* is the violation. Truth is not a defence here; typicality is.

Consequence: ad disapproval, and at scale, account-level restriction.

### b. Unacceptable business practices — the one that ends the account

Same page, and this is the dangerous tier:

> Offer products or services that you don't have or can't deliver [...]
> **Lie about services that could put people's health or safety at risk,
> like pretending to provide medical help when you don't**

And the penalty, quoted exactly:

> Violations of this policy are taken very seriously and are considered
> egregious. [...] If we find violations of this policy, your Google Ads
> accounts will be suspended. **This suspension occurs upon detection and
> without prior warning. You will not be allowed to advertise with Google Ads
> again.** [...] Accounts are only reinstated in compelling circumstances.

No warning. No second campaign. Not just the campaign — the accounts, plural,
and the person behind them.

Google reviews **the landing page and the website**, not only the ad text:
"Google may review information from multiple sources including your ad,
website, accounts, and third-party sources."

### c. Clickbait ads — the one that kills the obvious ad copy

Same page:

> Ads that use negative life events such as death, accidents, illness,
> arrests or bankruptcy to induce fear, guilt or other strong negative
> emotions to pressure the viewer to take immediate action are not allowed.

This rules out the entire instinctive ad-copy register for this market.
"Is your marriage falling apart?", "Losing everything?", "Sudden run of bad
luck?" are all out. Not borderline — out.

---

## 3. Blocker: the testimonials page cannot be live when ads run

This is the single thing standing between this site and a usable Google Ads
account, and it needs an owner decision, because the testimonials were
previously kept deliberately.

`src/app/(site)/testimonials/page.tsx` and the per-service pages carry claims
that land squarely in clause (a), and several in clause (b). The health ones
are the account-ending kind, because they position spiritual work as
succeeding where medicine failed:

| Quote | Clause |
| --- | --- |
| "I was always sick … **No doctor could find the cause.** … After the healing, my health improved dramatically" | (b) health/safety |
| "terrible nightmares … **no doctor could explain** … The nightmares stopped completely" | (b) health/safety |
| "the pattern of failed marriages and **sudden illness** … My sister's health improved" | (b) health/safety |
| "My husband returned **within three weeks**" | (a) improbable result as likely |
| "Within one week, my partner recommitted fully" | (a) |
| "three separate clients contacted me **within ten days** … nothing short of miraculous" | (a) + financial |
| "received an unexpected promotion and a bonus that covered my outstanding debts" | (a) + financial |
| "the protection spell worked **exactly as described** … the negative pattern stopped immediately" | (a) |

Note that the repository's own promise guard, `tests/unit/promises.test.ts`,
**deliberately excludes** the testimonials (`TESTIMONIALS_PAGE`,
`TESTIMONIAL_BLOCK`). Every other page on the site is held to a standard
these are exempt from. That exemption was a reasonable editorial choice when
the only audience was visitors. It is not survivable when the audience
includes a Google policy reviewer.

### The three ways out, in order of preference

1. **Reframe as experience, not outcome.** Keep the voice, drop the causal
   claim and the timetable. "I came in sceptical and left feeling heard" is
   publishable; "he came back in three weeks" is not. This keeps a
   testimonials page and keeps the ads account.
2. **Noindex the page and remove it from the ad funnel.** Weakest option —
   Google reviews the site, not just the landing page, and a page reachable
   from the navigation is part of the site.
3. **Remove the health claims only, accept the rest.** Clears the
   account-ending tier (b) but leaves (a) disapprovals. Ads may run and get
   knocked back repeatedly.

Option 1 is the recommendation. It is a copy task, not an engineering one,
and the practice's own stated position already says it cannot promise
outcomes — the testimonials are the one place the site contradicts itself.

---

## 4. Conversion tracking — ready, but switched off

The plumbing is built and verified. `src/components/ConversionTracking.tsx`
carries a comment documenting a real bug that was found and fixed here: the
events were previously registered on `DOMContentLoaded` from an
`afterInteractive` script, so they never fired at all. It is now an effect
with delegated listeners, so client-side navigation is covered.

Events the site emits:

| Event | Fires on | Use as |
| --- | --- | --- |
| `whatsapp_click` | any `wa.me` link | **primary conversion** |
| `gate_handoff` | the qualifier hands off to WhatsApp | **primary conversion** |
| `gate_qualified` | visitor completes qualification | secondary |
| `phone_click`, `email_click` | `tel:` / `mailto:` | secondary |
| `gate_open`, `gate_step` | funnel entry and progress | diagnostic |
| `gate_declined`, `gate_abandoned`, `gate_care` | drop-off and safeguarding | diagnostic |
| `scroll_depth` | 25/50/75/90% | engagement |

**Nothing is being recorded today.** `Analytics.tsx` returns `null` unless
`NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, and it is set nowhere — not in
`.env.example`, not on the Vercel preview. The deployed preview was fetched
and contains no `googletagmanager` script. This is a hard prerequisite: do not
spend a pound before it is set, or the spend is unattributable.

### Setup order

1. Create a GA4 property; copy the `G-XXXXXXXXXX` measurement ID.
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` and **rebuild** — it is a
   `NEXT_PUBLIC_*` var, inlined at build time, not read at boot.
3. Confirm the tag loads, then mark `whatsapp_click` and `gate_handoff` as
   key events in GA4.
4. Link GA4 to Google Ads, import both as conversions.
5. Set `gate_handoff` as the primary; it is the qualified one. `whatsapp_click`
   counts taps that may never convert.

Because the real conversion completes inside WhatsApp, off-site, treat
`gate_handoff` as the optimisation target and reconcile against actual
bookings by hand for the first month. Do not let Smart Bidding optimise
toward a number nobody has reconciled.

---

## 5. Campaign structure

Search only to begin with. No Display, no Performance Max: PMax will place
this against inventory that invites exactly the complaints that trigger
policy review, and it gives almost no control over where the brand appears.

Pricing for reference: Basic Ritual $97, Full Spiritual Work $297 (USD),
Starter Consultation free, Deep Ancestral Work by quote.

| Ad group | Landing page | Intent |
| --- | --- | --- |
| Consultation | `/consultation/` | highest — wants to speak to someone |
| Traditional healing | `/traditional-healing/` | high |
| Protection | `/protection-spells/` | medium |
| Curse removal | `/curse-removal/` | medium |
| Ancestral / spirit work | `/spirit-blessings/` | medium |

Deliberately excluded at launch: `/love-spells/`, `/binding-spells/`,
`/money-spells/`, `/voodoo-spells/`. Those four are where the
"improbable result" and "enabling dishonest behavior" exposure concentrates —
a binding spell on a named third party is precisely the shape Google's
dishonest-behaviour policy exists to catch. Prove the account is in good
standing on the defensible half first.

### Keywords

Start exact and phrase only. Broad match on this vocabulary will pull in
every "how do I curse my ex" query in the English-speaking world.

```
Consultation
  [spiritual consultation]
  [traditional healer consultation]
  "speak to a traditional healer"
  "spiritual reading consultation"

Traditional healing
  [traditional healer]
  [traditional african healer]
  "traditional healing practitioner"

Protection
  [spiritual protection]
  "spiritual protection ritual"

Curse removal
  [curse removal]
  "spiritual cleansing ritual"

Ancestral
  [ancestral healing]
  "ancestral blessing ritual"
```

### Negative keywords — add before the first impression

```
free  diy  how to  yourself  at home  recipe  meaning  definition
wiki  reddit  youtube  tiktok  book  pdf  download  course  training
school  certification  jobs  salary  near me  fake  scam  exposed
debunked  reviews complaints  revenge  harm  kill  death  curse someone
hex someone  without their knowledge  without consent  make someone
```

That last cluster matters for more than wasted spend. The FAQ already answers
"can you do it without them knowing" with a plain no — buying traffic for
that query contradicts the site's own stated ethics and walks into the
Enabling dishonest behavior policy.

### Geography

Target the UK, Ireland, Germany, Netherlands, France, Belgium and the Nordics
by **presence, not interest** — "people in or regularly in" excludes the much
larger pool merely searching about those places. Set the campaign currency to
match the pricing (USD) or convert the tiers; a mismatch between ad copy and
checkout currency is a Dishonest pricing practices problem.

---

## 6. Ad copy that survives review

Rules this copy obeys: no outcome, no timetable, no health claim, no fear
hook, no "guaranteed", no superlatives about results.

**Consultation**

- Headlines: `Private Spiritual Consultation` · `Speak With a Practitioner`
  · `Thirteen Years of Practice` · `Confidential, No Obligation`
- Descriptions:
  - `A private conversation about your situation. No promises about outcomes — we will tell you honestly whether this is work we can take.`
  - `Traditional practice, conducted with discretion. Start with a free initial consultation.`

**Traditional healing**

- Headlines: `Traditional Healing Practice` · `Consult a Traditional Healer`
  · `Private and Confidential`
- Descriptions:
  - `Traditional spiritual practice by private consultation. We do not replace medical care and will say so plainly.`
  - `Begin with a conversation. Rituals from $97, discussed before anything is agreed.`

**Protection / cleansing**

- Headlines: `Spiritual Protection Work` · `Traditional Cleansing Ritual`
  · `By Private Consultation`
- Descriptions:
  - `Traditional protective and cleansing work, discussed in a private consultation before any commitment.`

The phrase "We do not replace medical care" is load-bearing. It is the
clearest available signal against the clause (b) reading, and it is also
simply true.

### Sitelinks

`About the practice` → `/about/` · `What this costs` → `/pricing/` ·
`Questions answered` → `/faq/` · `How we work` → `/consultation/`

Do **not** sitelink `/testimonials/` while it stands as written.

---

## 7. Before the first impression

- [ ] Domain resolves and serves the site over HTTPS
- [ ] `NEXT_PUBLIC_SITE_URL` matches the live origin, and so does
      `next-sitemap.config.js`
- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` set and the tag confirmed loading
- [ ] `whatsapp_click` and `gate_handoff` imported as Google Ads conversions
- [ ] Contact form actually delivers (`RESEND_API_KEY` — see
      `CPANEL-LAUNCH.md`, which flags this as unresolved)
- [ ] Testimonials decision made and applied
- [ ] Privacy policy reachable from the footer — required by the Data
      collection and use policy, and it is already written
- [ ] Advertiser identity verification completed in Google Ads; expect it to
      be asked for in this vertical
- [ ] Start at a low daily cap. The first week buys information, not clients.

---

## 8. Honest expectations

This vertical is reviewed by hand more often than most, and reviewer
judgement varies. A compliant account can still catch a disapproval, and the
appeal route is the Policy Manager, not support chat. Budget for two or three
weeks of policy iteration before steady delivery, and keep the ad copy
boring. Boring copy is what passes.

The asymmetry that should drive every decision here: a disapproved ad costs a
few days. An "unacceptable business practices" finding costs the ability to
advertise on Google permanently. Everything in section 3 exists because of
that asymmetry.
