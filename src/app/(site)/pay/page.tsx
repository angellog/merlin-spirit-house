import type { Metadata } from "next";
import Link from "next/link";

import GateTrigger from "@/components/gate/GateTrigger";
import { CURRENCY, formatAmount, paypalMeUrl, resolve } from "@/lib/payments/links";

/**
 * Paying for work that has already been agreed.
 *
 * This is not a checkout. The practice runs a personal PayPal account, so
 * there is no card form here, no order held on a server and no automatic
 * confirmation — tapping the button opens PayPal, and the practice finds out
 * when PayPal tells it. The page says so, because a page that looks like a
 * checkout and is not one leaves people wondering whether they have paid.
 *
 * It is deliberately reachable only two ways: from a link the practice sends
 * after a conversation, or from the pricing page's own tiers. There is no
 * link to it in the navigation, and no amount appears unless the URL carries
 * one the server recognises.
 */
export const metadata: Metadata = {
  title: "Paying for agreed work",
  description:
    "How to pay for work already agreed with Merlin Spirit House, and what the practice will and will not do with the payment.",
  robots: { index: false, follow: false },
};

// Read at request time rather than build time: the page is dynamic, so a
// change of handle does not need a rebuild.
export const dynamic = "force-dynamic";

const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";

type Search = Record<string, string | string[] | undefined>;

/** Query strings can repeat a key; take the first and ignore the rest. */
function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PayPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const handle = process.env.PAYPAL_ME_HANDLE?.trim();
  const secret = process.env.PAYMENT_LINK_SECRET;

  const asked = resolve(
    {
      tier: one(params.tier),
      amount: one(params.amount),
      ref: one(params.ref),
      for: one(params.for),
      sig: one(params.sig),
    },
    secret,
  );

  let payUrl: string | undefined;
  let handleProblem = false;
  if (handle && (asked.kind === "tier" || asked.kind === "custom")) {
    try {
      payUrl = paypalMeUrl(handle, asked.amount);
    } catch {
      // A misconfigured handle must not render a broken or, worse, a
      // plausible-looking wrong link.
      handleProblem = true;
    }
  }

  const reference = asked.kind === "custom" ? asked.reference : asked.kind === "tier" ? asked.reference : undefined;

  return (
    <>
      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">Paying for work already agreed</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Nothing on this page is charged automatically, and no card details
            are taken here.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {asked.kind === "refused" ? (
              <div className="border-2 border-rule-ink p-6">
                <h2 className="mb-3">This link will not do</h2>
                <p className="mb-4 text-ink-2">
                  {asked.why}. Rather than show you a figure that might be the
                  wrong one, this page is showing you nothing.
                </p>
                <p className="text-ink-2">
                  Do not pay anything on the strength of it. Go back to the
                  conversation you had with {clientTitle} {clientName} and ask
                  him to send the link again.
                </p>
              </div>
            ) : null}

            {asked.kind === "none" ? (
              <>
                <h2 className="mb-4">There is nothing to pay here yet</h2>
                <p className="mb-4 text-ink-2">
                  This page only shows an amount when it has been agreed first.
                  The practice does not take money before a conversation: the
                  first one is free, and it often ends with {clientTitle}{" "}
                  {clientName} saying there is no work here worth paying for.
                </p>
                <p className="mb-8 text-ink-2">
                  If you have already spoken to him, use the link he sent you.
                  If you have not, start there.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <GateTrigger source="float">Start a conversation</GateTrigger>
                  <Link href="/pricing/" className="link">
                    What the work costs
                  </Link>
                </div>
              </>
            ) : null}

            {asked.kind === "tier" || asked.kind === "custom" ? (
              <>
                <h2 className="mb-6">{asked.description}</h2>
                <p className="title-body mb-2 text-muted">Amount</p>
                <p className="mb-8 font-display text-[clamp(2.5rem,6vw,4rem)] leading-none tabular-nums text-ink">
                  ${formatAmount(asked.amount)} {CURRENCY}
                </p>

                {reference ? (
                  <div className="mb-8 border-2 border-rule-ink p-6">
                    <p className="title-body mb-2 text-muted">
                      Put this in the note when you pay
                    </p>
                    <p className="font-outlier text-[clamp(1.5rem,4vw,2rem)] leading-none text-ink">
                      {reference}
                    </p>
                    <p className="mt-4 text-sm text-ink-2">
                      PayPal gives the practice your name and the amount and
                      nothing else. Without this reference a payment cannot be
                      matched to your conversation, and sorting that out takes
                      days.
                    </p>
                  </div>
                ) : null}

                {payUrl ? (
                  <>
                    <a href={payUrl} className="btn" rel="noopener noreferrer" target="_blank">
                      Pay ${formatAmount(asked.amount)} with PayPal
                    </a>
                    <p className="mt-4 max-w-[52ch] text-sm text-ink-2">
                      This opens PayPal in a new tab. You pay there, not here.
                      Nothing is taken until you confirm it on PayPal&rsquo;s own
                      page, and you can close it at any point.
                    </p>
                  </>
                ) : (
                  <div className="border-2 border-rule-ink p-6">
                    <p className="mb-2 font-semibold text-ink">
                      {handleProblem
                        ? "This site's PayPal details are not set up correctly."
                        : "Online payment is not switched on yet."}
                    </p>
                    <p className="text-ink-2">
                      Nothing is wrong with your link. Message {clientTitle}{" "}
                      {clientName} and he will tell you how to pay
                      {reference ? <>, quoting {reference}</> : null}.
                    </p>
                  </div>
                )}
              </>
            ) : null}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="mb-5 title-body">Before you pay</h2>
            <ul className="border-t-2 border-rule-ink text-ink-2">
              {[
                "Only pay an amount you have already discussed. A figure you did not agree is a reason to stop and ask.",
                "The practice will never message you asking for a payment you were not expecting, and never with a deadline attached.",
                "No larger payment buys a stronger result. Anyone telling you otherwise is not this practice.",
                "Nobody here will suggest you borrow money to pay for this.",
                "No outcome is promised in exchange for any payment. That is true of every page on this site and it is true of this one.",
              ].map((line) => (
                <li key={line} className="border-b border-rule py-3 text-sm">
                  {line}
                </li>
              ))}
            </ul>

            <h2 className="mb-5 mt-10 title-body">Changing your mind</h2>
            <p className="mb-3 text-sm text-ink-2">
              If you are in the UK or the EU you have a statutory right to
              cancel a service bought at a distance within 14 days. If you ask
              for the work to begin inside those 14 days, you keep that right
              but may be charged for what has already been done.
            </p>
            <p className="text-sm text-ink-2">
              If you have paid and changed your mind, say so before the work
              starts and you will be refunded. Once materials have been bought
              and a ritual performed, that part has been done and cannot be
              undone. You will be told plainly what stage things reached.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
