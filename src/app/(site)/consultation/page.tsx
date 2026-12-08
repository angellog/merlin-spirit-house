import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/ContactForm";
import GateInline from "@/components/gate/GateInline";
import { business, consultationTimescale } from "@/lib/gate/knowledge";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientWhatsapp = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP || "";
const clientEmail =
  process.env.NEXT_PUBLIC_CLIENT_EMAIL || "contact@merlinspirithouse.com";
const clientDomain =
  process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

export const metadata: Metadata = {
  title: "The first conversation",
  description: `The first conversation with ${clientTitle} ${clientName} is free and carries no obligation. Five questions here, then WhatsApp, with what you wrote already in front of him.`,
  openGraph: {
    title: "The first conversation",
    description: `Free, private, and nothing promised in it. Five questions, then WhatsApp with ${clientTitle} ${clientName}.`,
    url: `${clientDomain}/consultation/`,
  },
  alternates: { canonical: "/consultation/" },
};

/**
 * Hero posture: Counter — the gate, given the whole first screen.
 *
 * Three claims on the page this replaced have been corrected rather than
 * restyled, because each contradicted the practice's own written rules:
 * "decades of practice" (it is thirteen years), a promise to say whether a
 * curse is present (nobody can know that from a message), and a guarantee
 * that nothing is "stored in insecure systems" (the disclaimer already says
 * the internet cannot be guaranteed secure). Each is listed in the handoff.
 */
const STAGES: [string, string][] = [
  [
    "He reads it himself",
    "Not an assistant and not a system. The answers you give here arrive on his phone written out, so the first reply is about your situation rather than a greeting.",
  ],
  [
    "He asks what is still missing",
    `Usually one or two things. A reading or a first conversation takes ${consultationTimescale}.`,
  ],
  [
    "He says whether this is work he can help with",
    "Sometimes the answer is no, or not yet, or see a doctor first. That answer costs nothing either.",
  ],
  [
    "One service is named, with what it costs",
    "One, not a menu, with a figure that starts from rather than lands on, and a range from past work rather than a date.",
  ],
  [
    "You decide, in your own time",
    "There is no countdown and no price that expires. If you go quiet, he follows up once and then leaves it.",
  ],
];

const LEARN = [
  "Whether what you describe is something he recognises from past work",
  "Which of the eight kinds of work, if any, actually fits",
  "What it would cost, as a figure that starts from rather than lands on",
  "How long work of that kind has taken before",
  "Whether distance makes a difference to it",
  "An honest answer about what is not possible",
];

export default function ConsultationPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private spiritual consultation",
    provider: {
      "@type": "Person",
      name: `${clientTitle} ${clientName}`,
      jobTitle: business.role,
    },
    description:
      "A free, private first conversation. No obligation, no outcome promised.",
    areaServed: business.serves.map((name) => ({ "@type": "Country", name })),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `The first conversation with ${clientTitle} ${clientName}`,
    url: `${clientDomain}/consultation/`,
    mainEntity: {
      "@type": "Person",
      name: `${clientTitle} ${clientName}`,
      ...(clientWhatsapp ? { telephone: clientWhatsapp } : {}),
      email: clientEmail,
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={contactPageSchema} />

      <section
        className="flex items-center border-b border-rule py-12 lg:py-16"
        style={{ minHeight: "calc(100svh - 7.5rem)" }}
      >
        <div className="container grid w-full items-center gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="mb-5">The first one is free</h1>
            <p className="lead">
              Five questions, then WhatsApp with it all written down.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <GateInline />
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container">
          <h2 className="mb-10 max-w-[16ch]">What happens after you send it</h2>
          <ol className="counted border-t-2 border-rule-ink">
            {STAGES.map(([title, body]) => (
              <li key={title} className="border-b border-rule py-6">
                <div className="grid gap-x-8 gap-y-1 lg:grid-cols-12">
                  <p className="font-medium text-ink lg:col-span-4">{title}</p>
                  <p className="max-w-[56ch] text-ink-2 lg:col-span-7 lg:col-start-6">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">What you are told, and what you are not</h2>
          <ul className="border-t-2 border-rule-ink lg:col-span-6 lg:col-start-7">
            {LEARN.map((item) => (
              <li key={item} className="border-b border-rule py-4 text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container">
          <h2 className="mb-10 max-w-[16ch]">Who reads it, and who does not</h2>
          <div>
            <dl className="grid gap-x-8 border-t-2 border-rule-ink sm:grid-cols-2">
              <div className="border-b border-rule py-4">
                <dt className="mb-1 font-medium text-ink">Who reads it</dt>
                <dd className="max-w-[52ch] text-ink-2">
                  {clientTitle} {clientName}, and nobody else. Not an
                  assistant, not an agency, not a system.
                </dd>
              </div>
              <div className="border-b border-rule py-4">
                <dt className="mb-1 font-medium text-ink">Where it goes</dt>
                <dd className="max-w-[52ch] text-ink-2">
                  To the practice by email, and into your own WhatsApp message.
                  Nowhere else. It is never sold or shared.
                </dd>
              </div>
              <div className="border-b border-rule py-4">
                <dt className="mb-1 font-medium text-ink">Before you consent</dt>
                <dd className="max-w-[52ch] text-ink-2">
                  Nothing leaves your browser. The questions you answer here
                  are held on your own device until you choose to send them.
                </dd>
              </div>
              <div className="border-b border-rule py-4">
                <dt className="mb-1 font-medium text-ink">What is not promised</dt>
                <dd className="max-w-[52ch] text-ink-2">
                  Security in transit. Messages over the internet, WhatsApp
                  included, pass through systems this practice does not
                  control. Write what you are comfortable writing.
                </dd>
              </div>
              <div className="border-b border-rule py-4">
                <dt className="mb-1 font-medium text-ink">Deleting it</dt>
                <dd className="max-w-[52ch] text-ink-2">
                  Ask, and it is deleted. The privacy page says how.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section
        id="consultation-form"
        className="border-t border-rule py-[var(--section-gap-s)]"
      >
        <div className="container grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-5">Or write it out instead</h2>
            <p className="lead">
              If you would rather take your time over it than answer questions,
              this reaches the same person.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
