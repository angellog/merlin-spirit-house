import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import GateTrigger from "@/components/gate/GateTrigger";
import { business } from "@/lib/gate/knowledge";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientYears = process.env.NEXT_PUBLIC_CLIENT_YEARS || "13";
const clientLocation =
  process.env.NEXT_PUBLIC_CLIENT_LOCATION || "Kampala, Uganda";
const clientDomain =
  process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

export const metadata: Metadata = {
  title: `About ${clientTitle} ${clientName}`,
  description: `${clientTitle} ${clientName} was born into a lineage of traditional healers in Uganda and has practised for ${clientYears} years, mostly for clients in Britain, Ireland and western Europe.`,
  alternates: { canonical: "/about/" },
};

/**
 * Shape: Long Document, hero posture Ledge.
 *
 * His own account of the work, kept as he wrote it. Two lines were corrected
 * rather than restyled: confidentiality described as "spiritual law" that
 * nothing could breach, which overstates what any website can promise, and a
 * countries list that named four the practice does not claim elsewhere. Both
 * are in the handoff.
 */
const COUNTRIES = business.serves;

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${clientTitle} ${clientName}`,
    jobTitle: business.role,
    url: `${clientDomain}/about/`,
    image: `${clientDomain}/images/practice/hands-and-divination-set.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    worksFor: {
      "@type": "Organization",
      name: business.name,
      url: clientDomain,
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <section
        className="flex flex-col justify-end border-b-2 border-rule-ink bg-paper-2 pb-14 pt-[clamp(5rem,18vh,11rem)]"
        style={{ minHeight: "calc(100svh - 7.5rem)" }}
      >
        <div className="container grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="mb-5">
              {clientTitle} {clientName}
            </h1>
            <p className="lead">
              {clientYears} years of it, from {clientLocation}.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
            <GateTrigger source="float">Start a conversation</GateTrigger>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid items-start gap-x-8 gap-y-12 lg:grid-cols-12">
          <article className="prose-body lg:col-span-6">
            <p>
              I was born into a family where the calling to heal was not chosen
              but inherited, passed down through generations of practitioners
              rooted in the soils of Uganda. From a young age the signs were
              unmistakable: vivid dreams that foretold events, a sensitivity to
              the energies around people and places, and the quiet guidance of
              ancestral voices that spoke through ritual and prayer.
            </p>
            <p>
              Under the tutelage of elder healers within my family lineage I
              spent years learning the sacred arts of West African Vodun: the
              preparation of traditional herbal remedies, the casting of
              protective spells, and the rituals of voodoo and ancestral
              communion. The training was rigorous. It demanded not only
              knowledge of herbs, roots and sacred objects but an understanding
              of the laws that govern the unseen world.
            </p>
            <p>
              What began as a duty to the ancestors has become my life&rsquo;s
              work: bringing healing, clarity and restoration to people who are
              suffering, whether from broken relationships, spiritual attack,
              generational misfortune or the weight of unseen forces. Today I
              serve clients across Africa, Europe, North America and beyond.
              The old ways carry power that no distance diminishes.
            </p>
            <p>
              What I will not do is promise you a result. Nobody honestly can,
              and the people who come to me have usually been promised
              everything by someone else already.
            </p>
          </article>

          <figure className="photo lg:col-span-5 lg:col-start-8">
            <Image
              src="/images/practice/offering-bowl.jpg"
              alt="A clay bowl of eggs set in dried herbs, with gourds and bottles behind it"
              width={1070}
              height={560}
              sizes="(max-width: 60rem) 100vw, 40vw"
              className="w-full"
            />
            <figcaption>
              An offering set before work begins. Photographed at the shrine.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">Where clients write from</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t-2 border-rule-ink">
              {COUNTRIES.map((country) => (
                <li key={country} className="border-b border-rule py-3 text-ink">
                  {country}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[52ch] text-sm text-muted">
              Most enquiries now come from Britain, Ireland and western Europe.
              Everything is conducted in English, and distance makes no
              difference to the work itself.
            </p>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">On confidentiality</h2>
          <div className="prose-body lg:col-span-6 lg:col-start-7">
            <p>
              What you tell me is read by me and by nobody else. It is not
              sold, not passed to a third party, and not used for anything but
              answering you.
            </p>
            <p>
              I will not tell you it is encrypted or anonymous, because it is
              not. Messages travel over the internet through systems I do not
              control. That is true of every practitioner you will write to,
              and the ones who say otherwise are the ones to be careful of.
            </p>
            <Link href="/privacy-policy/" className="link">
              What the site itself records
            </Link>
          </div>
        </div>
      </section>

      <section className="band--indigo py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-5">Start by telling me what happened</h2>
            <p className="lead mb-8">
              Five questions on this site, then WhatsApp with the whole thing
              already written down. The first conversation is free.
            </p>
            <GateTrigger source="close">Start a conversation</GateTrigger>
          </div>
        </div>
      </section>
    </>
  );
}
