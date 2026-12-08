import type { Metadata } from "next";
import Link from "next/link";

const clientEmail =
  process.env.NEXT_PUBLIC_CLIENT_EMAIL || "contact@merlinspirithouse.com";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What this website collects, when it collects it, where it goes, and what you can ask to have deleted.",
  alternates: { canonical: "/privacy-policy/" },
};

/**
 * Shape: Long Document, hero posture Banner.
 *
 * Rewritten rather than restyled, because the site's data flows changed: the
 * five-question conversation holds its answers in the visitor's own browser
 * and sends nothing until they consent, and the third-party live chat that
 * used to load on every page has been removed. A privacy notice that
 * describes neither of those would be wrong, which for a European audience
 * is the one kind of wrong that matters most here.
 */
const SECTIONS: [string, () => React.ReactNode][] = [
  [
    "The conversation on this site",
    () => (
      <>
      <p>
        The five questions you can answer before being passed to WhatsApp run
        in your own browser. Your answers are kept in your browser&rsquo;s
        session storage so that moving between pages does not lose them, and
        they are cleared when you close the tab.
      </p>
      <p>
        Nothing is sent to the practice until you choose the button that says
        so at the end. At that moment, and only then, your answers are emailed
        to the practice and carried into the WhatsApp message you send. If you
        stop, close the panel or decline, nothing leaves your browser.
      </p>
      <p>
        If an assistant key is configured, one answer at a time is sent to
        Anthropic&rsquo;s API so the conversation can acknowledge what you
        wrote in natural language. Nothing is stored there by this site, and
        the conversation works the same way with that turned off.
      </p>
    </>
    ),
  ],
  [
    "What else is collected",
    () => (
      <>
      <p>
        When you write through the contact form, by email or on WhatsApp, we
        receive what you choose to put in the message: a name, a way to reach
        you, and what you want help with.
      </p>
      <p>
        The server briefly uses your IP address to rate-limit the enquiry
        endpoints, so that they cannot be abused. It is not written to a
        database and not kept.
      </p>
    </>
    ),
  ],
  [
    "What it is used for",
    () => (
      <p>
      Answering you, and nothing else. It is not sold, not rented, not shared
      with a third party for their own purposes, and not used to market
      anything to you.
    </p>
    ),
  ],
  [
    "How long it is kept",
    () => (
      <p>
      Enquiries reach the practice by email and stay in that mailbox and on
      WhatsApp. You can ask for yours to be deleted at any time by writing to{" "}
      <a className="link" href={`mailto:${clientEmail}`}>
        {clientEmail}
      </a>
      , and it will be.
    </p>
    ),
  ],
  [
    "Cookies and measurement",
    () => (
      <>
      <p>
        This site sets no advertising cookies and runs no advertising pixels.
        The conversation uses your browser&rsquo;s session storage, which is
        not a cookie and is cleared with the tab.
      </p>
      <p>
        If Google Analytics is configured for this deployment it sets its own
        cookies to count visits. It is not enabled unless a measurement ID is
        set, and nothing you type into the conversation or the form is sent to
        it.
      </p>
    </>
    ),
  ],
  [
    "Who else is involved",
    () => (
      <ul>
      <li>
        <strong>Resend</strong> delivers enquiry emails to the practice.
      </li>
      <li>
        <strong>WhatsApp, owned by Meta</strong>, carries the conversation once
        you open it, under its own terms.
      </li>
      <li>
        <strong>Anthropic</strong>, only where an assistant key is configured,
        reads one answer at a time to phrase a reply.
      </li>
      <li>
        <strong>Google Analytics</strong>, only where a measurement ID is
        configured.
      </li>
    </ul>
    ),
  ],
  [
    "Your rights",
    () => (
      <p>
      Under the UK GDPR and the EU GDPR you can ask what is held about you, ask
      for it to be corrected or erased, ask for processing to be restricted or
      objected to, and ask for a copy. Write to{" "}
      <a className="link" href={`mailto:${clientEmail}`}>
        {clientEmail}
      </a>{" "}
      and it will be dealt with. If you are in the UK or the EU you may also
      complain to your national data protection authority.
    </p>
    ),
  ],
  [
    "Security, honestly",
    () => (
      <p>
      Messages over the internet pass through systems this practice does not
      control. Nothing here is end-to-end encrypted by us, and we will not tell
      you otherwise. Write what you are comfortable writing.
    </p>
    ),
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">Privacy</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            What is collected, where it goes, how to delete it.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container">
          <div className="border-t-2 border-rule-ink">
            {SECTIONS.map(([heading, body]) => (
              <div
                key={heading}
                className="grid gap-x-8 gap-y-4 border-b border-rule py-10 lg:grid-cols-12"
              >
                <h2 className="text-title lg:col-span-4">
                  <span className="title-body">{heading}</span>
                </h2>
                <div className="prose-body lg:col-span-7 lg:col-start-6">
                  {body()}
                </div>
              </div>
            ))}
          </div>

          <Link href="/disclaimer/" className="link mt-10">
            What this work is and is not
          </Link>
        </div>
      </section>
    </>
  );
}
