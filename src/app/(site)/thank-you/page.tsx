import type { Metadata } from "next";
import Link from "next/link";
import GateTrigger from "@/components/gate/GateTrigger";

// Post-conversion page. It stays out of the index: it has no search value,
// and when indexed it can rank for brand queries ahead of the real pages and
// show visitors a "message received" screen they never submitted.
export const metadata: Metadata = {
  title: "It arrived",
  robots: { index: false, follow: false },
};

const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";

export default function ThankYouPage() {
  return (
    <section
      className="flex items-center py-[var(--section-gap-s)]"
      style={{ minHeight: "calc(100svh - 7.5rem)" }}
    >
      <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="mb-5">It arrived</h1>
          <p className="lead mb-8">
            {clientTitle} {clientName} reads these himself, usually within a
            few hours.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <GateTrigger source="float">Add anything you left out</GateTrigger>
            <Link href="/" className="link">
              Back to the start
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
