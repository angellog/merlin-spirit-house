import Link from "next/link";
import { pricing } from "@/lib/gate/knowledge";

/**
 * "What does it cost?" — the four tiers as ruled rows, the free one set
 * largest because it is the offer (Loom's Range: the price as a figure).
 *
 * Every figure comes from `content/knowledge/knowledge.json`, which the
 * practice keeps in step with this page, so an operator on WhatsApp and the
 * website can never quote different numbers.
 */
const WHAT: Record<string, string> = {
  "Starter Consultation": "The first conversation. No obligation, nothing to pay.",
  "Basic Ritual": "Single-focus work: one spell, or a cleansing.",
  "Full Spiritual Work": "Layered work, often staged over several weeks.",
  "Deep Ancestral Work": "Generational work, scoped after a consultation.",
};

export default function PriceTable() {
  return (
    <section id="prices" className="py-[var(--section-gap)]">
      <div className="container">
        <div className="mb-10 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 className="lg:col-span-5">The first one is free</h2>
          <p className="lead lg:col-span-6 lg:col-start-7">
            Two tiers start &ldquo;from&rdquo; because scope varies. The exact
            figure is agreed before any work begins, and there are no fees
            after it.
          </p>
        </div>

        <table>
          <caption className="visually-hidden">
            What each tier of work costs, in {pricing.currency}
          </caption>
          <thead>
            <tr>
              <th scope="col">Tier</th>
              <th scope="col">What it is</th>
              <th scope="col" className="text-right">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {pricing.tiers.map((tier) => {
              const free = tier.price.toLowerCase() === "free";
              return (
                <tr key={tier.name}>
                  <th scope="row" className="pr-6 font-medium text-ink">
                    {tier.name}
                  </th>
                  <td className="pr-6 text-ink-2">{WHAT[tier.name] ?? ""}</td>
                  <td className="whitespace-nowrap text-right align-baseline">
                    <span
                      className={
                        free
                          ? "font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none text-ink"
                          : "num font-medium text-ink"
                      }
                    >
                      {tier.price}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p className="mt-8 max-w-[52ch] text-sm text-muted">
          Prices are in US dollars, which is what the practice quotes
          everywhere. Your bank converts at its own rate.
        </p>
        <Link href="/pricing/" className="link mt-6">
          What each tier includes
        </Link>
      </div>
    </section>
  );
}
