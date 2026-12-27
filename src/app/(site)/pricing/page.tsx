import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GateTrigger from "@/components/gate/GateTrigger";
import { business, pricing } from "@/lib/gate/knowledge";
import { slugify, tierBySlug } from "@/lib/payments/links";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";

// The pay links appear only once PayPal is actually configured, so the page
// stays correct on a site that has not set it up.
//
// Rendered per request rather than at build. Statically, `payable` was baked
// in at build time, so setting PAYPAL_ME_HANDLE in the hosting panel left
// this page saying payments were off while /pay/ — which is dynamic — said
// they were on. A feature that is half switched on depending on when a
// variable was set is a trap for whoever operates this, and the page is a
// list of four prices rendered from a local file, so serving it per request
// costs almost nothing.
export const dynamic = "force-dynamic";

function payable() {
  return Boolean(process.env.PAYPAL_ME_HANDLE?.trim());
}

export const metadata: Metadata = {
  title: "What the work costs",
  description: `The first consultation with ${clientTitle} ${clientName} is free. Basic ritual work from $97, full spiritual work from $297, and nothing charged that was not agreed first.`,
  alternates: { canonical: "/pricing/" },
};

/**
 * Shape: a catalogue of four tiers as ruled rows, hero posture Banner.
 *
 * The four equal cards with a "Most popular" ribbon are gone: a ribbon on a
 * $297 tier is a nudge, and `content/knowledge/02-pricing.md` says to lead
 * with the free consultation every time instead.
 */
const DETAIL: Record<
  string,
  { what: string; includes: string[]; }
> = {
  "Starter Consultation": {
    what: "The first conversation, on WhatsApp, after the five questions on this site.",
    includes: [
      "He reads what you wrote himself",
      "An honest answer on whether this is work he can help with",
      "The service that fits, named, with its cost",
      "No obligation and nothing to pay",
    ],
  },
  "Basic Ritual": {
    what: "Single-focus work: one spell, or a cleansing.",
    includes: [
      "One piece of work, agreed in detail first",
      "The work itself done within one to two weeks",
      "One follow-up conversation",
    ],
  },
  "Full Spiritual Work": {
    what: "Layered work, often staged over several weeks.",
    includes: [
      "Several pieces of work, sequenced",
      "Commonly several weeks, sometimes staged",
      "Contact throughout, not only at the end",
    ],
  },
  "Deep Ancestral Work": {
    what: "Generational work, scoped after a consultation.",
    includes: [
      "Scope and cost settled before anything begins",
      "Reviewed as it progresses rather than booked in advance",
      "No end date set at the start",
    ],
  },
};

const offerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Traditional spiritual work",
  provider: { "@type": "Person", name: `${clientTitle} ${clientName}` },
  areaServed: business.serves.map((name) => ({ "@type": "Country", name })),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: pricing.currency,
    description: "The first consultation, free and with no obligation",
  },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={offerSchema} />

      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">What the work costs</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Agreed before anything begins. Nothing charged after it.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container">
          <dl className="border-t-2 border-rule-ink">
            {pricing.tiers.map((tier) => {
              const detail = DETAIL[tier.name];
              const free = tier.price.toLowerCase() === "free";
              return (
                <div
                  key={tier.name}
                  className="grid gap-x-8 gap-y-4 border-b border-rule py-10 first:pt-0 lg:grid-cols-12"
                >
                  {/* The name and the price are one term, and <dt> has to be
                      a direct child of the row <div> — a second wrapper here
                      put it two levels below the <dl> and broke the list for
                      a screen reader. */}
                  <dt className="lg:col-span-4">
                    <span className="title-body mb-2 block">{tier.name}</span>
                    <span
                      className={`block font-display tabular-nums leading-none text-ink ${
                        free
                          ? "text-[clamp(2.25rem,5vw,3.5rem)]"
                          : "text-[clamp(1.5rem,2.6vw,2.25rem)]"
                      }`}
                    >
                      {tier.price}
                    </span>
                  </dt>
                  <dd className="lg:col-span-7 lg:col-start-6">
                    <p className="mb-4 max-w-[52ch] text-ink-2">{detail?.what}</p>
                    <ul className="border-t border-rule">
                      {detail?.includes.map((line) => (
                        <li
                          key={line}
                          className="border-b border-rule py-2 text-ink-2 last:border-b-0"
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                    {/* Only the tiers with a figure can be paid from here,
                        and only once PayPal is switched on. The free tier has
                        nothing to pay, and "Custom quote" has no figure until
                        somebody has looked at the situation. */}
                    {payable() && tierBySlug(slugify(tier.name)) ? (
                      <p className="mt-5">
                        <Link href={`/pay/?tier=${slugify(tier.name)}`} className="link">
                          Pay this now, if it is already agreed
                        </Link>
                      </p>
                    ) : null}
                  </dd>
                </div>
              );
            })}
          </dl>

          {/* These were rendered straight from `pricing.notes` in
              content/knowledge/knowledge.json, which is the rule list the
              practice wrote for whoever is answering messages — so the page
              was showing visitors staff instructions in the imperative:
              "Quote 'from' figures only", "Never suggest borrowing money".
              The rules still govern the gate's replies, where they belong;
              what a reader needs is the commitment those rules produce. */}
          <ul className="mt-10 max-w-[60ch] text-ink-2">
            {[
              "No hidden fees. Nothing is charged after the work beyond what was agreed before it.",
              "The “from” figures are a floor, not a price. The exact figure is settled in the free consultation, before anything begins.",
              "A larger payment does not buy a stronger result, and nobody here will tell you otherwise.",
              "Nobody here will suggest you borrow money to pay for this.",
              "Prices are in US dollars, which is what the practice quotes everywhere. Your bank converts at its own rate.",
            ].map((note) => (
              <li key={note} className="border-b border-rule py-2">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container">
          <h2 className="visually-hidden">Why two of them say &ldquo;from&rdquo;</h2>
          <p className="max-w-[18ch] font-display text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[1.08] text-ink">
            A fixed price beside work nobody has looked at yet is a number
            somebody invented.
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-6 lg:grid-cols-12">
            <p className="max-w-[46ch] text-ink-2 lg:col-span-5">
              What a situation needs is settled in the free consultation, and
              the figure is agreed there before anything starts.
            </p>
            <p className="max-w-[46ch] text-ink-2 lg:col-span-5 lg:col-start-7">
              The &ldquo;from&rdquo; is the floor, not the price. If the scope
              grows you are told before the work, not after it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">If it is more than you have</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t-2 border-rule-ink">
              <li className="border-b border-rule py-4 text-ink-2">
                Say so. The consultation costs nothing, so you can find out
                whether this is even the right work before money comes up.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                Ask what matters most. A basic ritual often addresses the
                urgent part, with more later if it helps.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                Nobody here will suggest you borrow, and no larger payment
                buys a stronger result.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                There is no discount that expires, because a deadline aimed at
                a worried person is a sales tactic, not a price.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band--indigo py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-5">Nothing is charged before you have spoken</h2>
            <p className="lead mb-8">
              The free consultation exists so nobody has to pay to find out
              whether this is work that can help them.
            </p>
            <GateTrigger source="pricing">Start a conversation</GateTrigger>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="mb-4 text-paper/85">
              If a figure here is genuinely out of reach, say so. Nobody is
              pushed into spending money they do not have, and there is no
              discount that expires.
            </p>
            <Link href="/consultation/" className="link text-paper">
              What happens in the first conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
