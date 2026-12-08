# Launch runbook

Everything between this branch and a live site, in the order it has to
happen. Items marked **blocker** stop a launch; the rest can follow it.

## 1. Decisions only the owner can make

| # | Decision | Why it blocks |
|---|---|---|
| 1 | **blocker** Which mailbox is real: `contact@` or `info@merlinspirithouse.com`? | Both appear in the old copy. The whole site now reads one env var, so this is one value, but it has to exist and be monitored. |
| 2 | **blocker** Are the eight testimonials on `/testimonials/` real, and did those people agree to be quoted? | They are carried over as found. If any cannot be stood behind, delete it. Publishing an invented testimonial to UK or EU consumers is a misleading commercial practice, not just bad taste. |
| 3 | **blocker** Is thirteen years right, and is the practice still at one shrine in Kampala? | Stated on the home page, `/about/`, and in the structured data. |
| 4 | Refunds: is there a window, and how long? | `/disclaimer/` currently says "No refund is guaranteed, though legitimate concerns will be addressed on a case-by-case basis", which is the owner's existing position. Most UK and EU consumers buying a service at a distance have a statutory right to cancel within fourteen days, with exceptions for services already begun with the consumer's agreement. **Take advice on this before taking money from UK or EU clients**, then say the answer plainly on `/disclaimer/`. |
| 5 | Is there a photograph of the practitioner that may be published? | There is none in the repository. The site says so by showing the work instead of a face, which is honest but costs trust with a sceptical reader. One good portrait is the single highest-value asset this site could gain. |

## 2. Environment

Copy `.env.example` to `.env.local` for local work; on cPanel enter the same
keys under *Setup Node.js App → Environment Variables*.

Remember that `NEXT_PUBLIC_*` values are inlined **at build time**. Changing
one means rebuilding and re-uploading, not restarting.

**blocker** before launch:

```
NEXT_PUBLIC_SITE_URL      the live https origin, no trailing slash
NEXT_PUBLIC_CLIENT_WHATSAPP   digits only, full international format
NEXT_PUBLIC_CLIENT_EMAIL      the mailbox from decision 1
RESEND_API_KEY                without it the contact form returns 503 and
CONTACT_TO_EMAIL              says so, and a qualified gate lead reaches
CONTACT_FROM_EMAIL            WhatsApp but no copy is kept
```

`next-sitemap.config.js` hardcodes `https://merlinspirithouse.com`. If the
live domain differs, change it there as well.

Optional:

```
NEXT_PUBLIC_GA_MEASUREMENT_ID   analytics, including the gate funnel
ANTHROPIC_API_KEY               natural acknowledgements in the gate
GATE_MODEL                      defaults to claude-opus-5-5
NEXT_PUBLIC_SANITY_PROJECT_ID   the studio; the site runs without it
SANITY_API_READ_TOKEN
SANITY_REVALIDATE_SECRET
```

## 3. WhatsApp

1. The number in `NEXT_PUBLIC_CLIENT_WHATSAPP` must be a WhatsApp account
   somebody watches. Every enquiry on the site now ends there.
2. Read `content/knowledge/06-whatsapp-playbook.md`. It still applies, with
   one change: stage two, "understand", has already happened. The first
   message now arrives as a written brief, so the first reply should respond
   to what it says rather than ask for it again.
3. A lead whose email copy carries **READ FIRST — boundary signals** has
   asked for something the practice declines, or disclosed something that
   needs care. Read that line before opening the chat.
4. Never broadcast. It breaches WhatsApp's own rules and gets the number
   banned, which costs every future enquiry. The number is inlined at build
   time, so replacing a banned one needs a rebuild and redeploy.

## 3b. Taking payment

Payments are **off** until `PAYPAL_ME_HANDLE` is set. With it empty the pay
page says payment is arranged in conversation, the pricing tiers show no pay
link, and nothing anywhere is broken. That is a valid way to launch.

### Two things to settle before switching it on

1. **The account must be able to receive.** Ugandan PayPal accounts have
   historically been able to send but not receive. Confirm it against the
   real account — try receiving a small payment from someone abroad — before
   you put a pay link in front of a client.
2. **It should be a Business account.** PayPal's User Agreement says a
   personal account whose activity "primarily involves business or
   commercial activity" may be closed unless it is converted. The realistic
   failure is a limitation that freezes the balance while PayPal reviews it,
   which is worst precisely when money is coming in. A Business account also
   gives the payer buyer protection, which a friends-and-family transfer
   does not.

### How it works

There is no checkout. PayPal.me is a link, not an API: nothing is held on
the server, nothing is captured, and no webhook tells the site a payment
happened. You find out when PayPal tells you. The pay page says all of this
so nobody is left wondering whether they have paid.

Two ways in:

- **The pricing tiers.** `/pay/?tier=basic-ritual` and
  `?tier=full-spiritual-work`. The figures come from
  `content/knowledge/knowledge.json`, the same source the pricing page
  renders, so the server decides the amount and the URL cannot change it.
  The free consultation and the custom quote have no pay link, because one
  has nothing to pay and the other has no figure yet.
- **A link you generate**, for a price agreed in conversation:

  ```bash
  PAYMENT_LINK_SECRET=... node scripts/payment-link.mjs 450 "Curse removal, staged over three weeks"
  ```

  It prints a signed URL and a reference. Paste the URL into WhatsApp. The
  signature is what stops the person you send it to editing `amount=450`
  down to `amount=1` — an edited link is refused with an explanation rather
  than quietly showing a different figure.

### The reference matters more than it looks

PayPal.me carries no metadata. When a payment lands you get a name and an
amount and nothing else. The reference the page shows is the only thread
back to the conversation, which is why the page makes so much of it and why
the generator prints it for you to note down.

### Switching it on

Set `PAYPAL_ME_HANDLE` and `PAYMENT_LINK_SECRET` in the hosting panel and
restart the app. Both the pay page and the pricing page read them per
request, so no rebuild is needed and the two cannot end up disagreeing about
whether payments exist.

That is unlike the `NEXT_PUBLIC_*` values elsewhere in this app, which are
inlined at build time and do need a rebuild. These two are deliberately not
`NEXT_PUBLIC_`: the secret must never reach a browser.

## 4. Build and deploy

```bash
npm ci
npm run typecheck          # tsc --noEmit
npm run lint               # eslint
npm test                   # 179 unit tests
npm run build              # next build + next-sitemap
npm run test:e2e           # 174 Playwright checks against the built site
```

`.github/workflows/ci.yml` runs all of that on every pull request, so a red
tick on GitHub means one of them failed before you got to it.

### robots.txt and the sitemap

Both are written by `next-sitemap` into `public/` during `npm run build`, and
neither is committed — a file in `public/` shadows an app route of the same
name, so `app/robots.ts` and `app/sitemap.ts` used to be dead code whose
`Disallow` rules never shipped. They are gone; `next-sitemap.config.js` is the
only thing that writes either, and `tests/e2e/crawl.spec.ts` asserts what the
server really serves.

Two consequences for a deploy:

- **The build must run on, or before, the host.** A tree without
  `public/robots.txt` was not built. `scripts/package-cpanel.sh` copies
  `public/` after the build, so the zip always carries them.
- **The domain is pinned in the config**, not read from
  `NEXT_PUBLIC_SITE_URL` — that variable is `localhost` in `.env.local`, and
  reading it would bake localhost URLs into the sitemap of any build made on
  a developer's machine. To build for a staging domain, set `SITE_URL`.

To serve a build locally the way the host does, run `npm start`. It calls
`scripts/serve-standalone.sh`. Do not reach for `next start`: with
`output: "standalone"` it warns and then 500s on every chunk, and the site
renders as unstyled HTML — which looks like a CSS bug and is not one.

For cPanel, `scripts/package-cpanel.sh` and `CPANEL-LAUNCH.md` describe the
standalone bundle. `next.config.ts` already sets `output: "standalone"` and
`trailingSlash: true`; every internal link in the site uses the
trailing-slash form, so there are no redirect hops.

## 5. After the first deploy

- [ ] Walk the gate yourself on a phone, from the home page, through to
      WhatsApp. The message should arrive with all five answers in it.
- [ ] Type a crisis sentence into the first question on the live site and
      confirm the helplines appear and no WhatsApp link does.
- [ ] Submit the contact form and confirm the email arrives.
- [ ] Check `/sitemap.xml` and `/robots.txt` against the live domain.
- [ ] Submit the sitemap in Google Search Console and request indexing for
      `/`, `/pricing/` and the eight service pages.
- [ ] Confirm the Open Graph image renders by pasting the URL into WhatsApp.
- [ ] Set up an uptime check on `/` and on `/api/contact/`.

## 6. Watch these in the first month

| Signal | Where | What it means |
|---|---|---|
| `gate_open → gate_qualified` | GA4 | How many people finish five questions. If it is under about a third, the questions are too long or the hero is not explaining itself. |
| `gate_qualified → gate_handoff` | GA4 | Should be near 1.0. If it is not, the WhatsApp link is failing on some device. |
| `gate_care` | GA4 | Not a lost sale. It is the site doing its job. |
| `gate_abandoned` by step | GA4 | Which question people stop at. |
| Boundary-flagged leads | the inbox | If the same flag keeps arriving, the page that sends them needs clearer words. |

## 7. Things deliberately left undone

- **No cookie banner.** The site sets no advertising cookies and loads no
  third-party widget. If Google Analytics is switched on, a consent banner
  for it becomes necessary for UK and EU visitors; the gate itself needs
  none, because it stores nothing until the visitor asks it to.
- **No phone number as a telephone.** The old `tel:` links are gone: nobody
  answers that number as a phone.
- **No live chat widget.** The gate replaced JivoChat entirely.
