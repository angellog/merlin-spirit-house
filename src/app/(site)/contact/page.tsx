import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/ContactForm";
import GateTrigger from "@/components/gate/GateTrigger";
import { business, consultationTimescale } from "@/lib/gate/knowledge";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientEmail =
  process.env.NEXT_PUBLIC_CLIENT_EMAIL || "contact@merlinspirithouse.com";
const clientLocation =
  process.env.NEXT_PUBLIC_CLIENT_LOCATION || "Kampala, Uganda";
const clientDomain =
  process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to ${clientTitle} ${clientName} directly, or answer five questions and go straight to WhatsApp. Both reach the same person, and neither costs anything.`,
  alternates: { canonical: "/contact/" },
};

/**
 * Shape: Form, hero posture Banner.
 *
 * Two ways in, named honestly: the conversation, which is faster because it
 * arrives understood, and the form, which suits people who would rather
 * write than be asked. The page no longer offers a phone number for calls,
 * because the practice answers on WhatsApp and the old "Call Now" button
 * pointed at the same number with no one expecting a call on it.
 */
export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${business.name}`,
    url: `${clientDomain}/contact/`,
    mainEntity: {
      "@type": "Person",
      name: `${clientTitle} ${clientName}`,
      email: clientEmail,
      jobTitle: business.role,
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">Two ways to reach him</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Both reach the same person. Neither costs anything.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container grid items-start gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-5">The conversation</h2>
            <p className="mb-6 max-w-[48ch] text-ink-2">
              Five questions, two minutes, then WhatsApp with everything you
              said already written out. It is quicker than it sounds, and it
              means the first reply is about your situation rather than a
              greeting.
            </p>
            <GateTrigger source="contact">Start a conversation</GateTrigger>

            <dl className="mt-10 border-t-2 border-rule-ink">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="text-sm text-muted">A first reply</dt>
                <dd className="font-medium">{consultationTimescale}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="text-sm text-muted">Where he writes from</dt>
                <dd className="font-medium">{clientLocation}</dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="text-sm text-muted">By email</dt>
                <dd className="font-medium">
                  <a className="link" href={`mailto:${clientEmail}`}>
                    {clientEmail}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule py-3">
                <dt className="text-sm text-muted">Distance</dt>
                <dd className="max-w-[26ch] text-right font-medium">
                  Makes no difference to the work
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="mb-5">Or write it out</h2>
            <p className="mb-8 max-w-[48ch] text-ink-2">
              Take as long as you like over it. This reaches the same person
              and he answers it himself.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">What is worth putting in it</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t-2 border-rule-ink">
              <li className="border-b border-rule py-4 text-ink-2">
                What has been happening, in your own words. There is no right
                way to put it.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                How long it has been going on. A fresh crisis and a long
                pattern call for different things.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                What you have already tried, including a doctor or another
                practitioner.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                Who else is involved, if anyone.
              </li>
              <li className="border-b border-rule py-4 text-ink-2">
                What a good outcome would look like to you. This is the one
                that decides most of it.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">What he will not answer</h2>
          <div className="prose-body lg:col-span-6 lg:col-start-7">
            <p>
              A request to harm, punish or control another person, whatever
              they have done. A question about a medical condition, which
              belongs with a doctor. Anything from or about someone under
              eighteen.
            </p>
            <p>
              If you are in danger or in crisis right now, this is the wrong
              place: please contact emergency services or a crisis line where
              you are, today.
            </p>
            <Link href="/disclaimer/" className="link">
              The full limits of this work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
