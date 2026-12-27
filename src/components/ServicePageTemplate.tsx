import Link from "next/link";
import Image from "next/image";
import type { PortableTextBlock } from "@portabletext/react";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import JsonLd from "@/components/JsonLd";
import GateTrigger from "@/components/gate/GateTrigger";
import { business, serviceBySlug } from "@/lib/gate/knowledge";
import type { ServiceSlug } from "@/lib/gate/types";

interface ServicePageTemplateProps {
  title: string;
  seoH1: string;
  subheading: string;
  leadParagraph: string;
  /**
   * Kept so the eight call sites need no edit. The gate builds its own
   * WhatsApp message from the answers it collects, so this is no longer read.
   */
  whatsappPreFill?: string;
  whatIsSection: PortableTextBlock[];
  whoNeedsSection: string[];
  processSteps: string[];
  whatToExpect: PortableTextBlock[];
  testimonials: Array<{
    name: string;
    location: string;
    quote: string;
    rating: number;
  }>;
  faqItems: Array<{ question: string; answer: PortableTextBlock[] }>;
  relatedServices: Array<{ title: string; href: string }>;
  conversionCopy: { heading: string; body: string };
  heroImage?: string;
  /** Path segment for this service, defaulting to the slugified title. */
  slug?: string;
}

const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";
const CLIENT_WHATSAPP = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP ?? "";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://merlinspirithouse.com";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Every service page. Shape: Conversational FAQ, hero posture Ledge — a tall
 * field with the head resting at its base (`layout.md` § 6).
 *
 * The photograph waits for "What to expect" rather than filling the hero:
 * the service photographs vary in quality and several would be a weak first
 * screen, where the name of the work set large in Caslon never is.
 */
export default function ServicePageTemplate({
  title,
  seoH1,
  subheading,
  leadParagraph,
  whatIsSection,
  whoNeedsSection,
  processSteps,
  whatToExpect,
  testimonials,
  faqItems,
  relatedServices,
  conversionCopy,
  heroImage,
  slug,
}: ServicePageTemplateProps) {
  const servicePath = `/${slug ?? slugify(title)}/`;
  const serviceSlug = (slug ?? slugify(title)) as ServiceSlug;
  const service = serviceBySlug(serviceSlug);
  const serviceUrl = `${SITE_URL}${servicePath}`;
  const providerName = `${CLIENT_TITLE} ${CLIENT_NAME}`.trim();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: title,
    description: subheading,
    url: serviceUrl,
    provider: {
      "@type": "Person",
      name: providerName,
      jobTitle: business.role,
      url: `${SITE_URL}/about/`,
    },
    areaServed: business.serves.map((name) => ({ "@type": "Country", name })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/consultation/`,
      ...(CLIENT_WHATSAPP
        ? { servicePhone: `+${CLIENT_WHATSAPP.replace(/[^0-9]/g, "")}` }
        : {}),
      availableLanguage: { "@type": "Language", name: "English" },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: title, item: serviceUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
          .map((block) =>
            "children" in block && Array.isArray(block.children)
              ? block.children
                  .map((child) =>
                    typeof child === "object" && child && "text" in child
                      ? String(child.text)
                      : ""
                  )
                  .join("")
              : ""
          )
          .join(" "),
      },
    })),
  };

  // "Love Spells" takes a plural verb and "Traditional Healing" does not, so
  // the section head has to agree with the title rather than assume one.
  const subject = title.toLowerCase();
  const isPlural = /s$/.test(subject) && !/ss$/.test(subject);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Ledge: the field above, the head resting at its base. */}
      {/* Ledge: a tall field with the head resting at its base. The field is
          a desktop composition; on a phone it is 380px of nothing before the
          first word, so the minimum height only applies from 64rem up. */}
      <section className="ledge flex flex-col justify-end border-b-2 border-rule-ink bg-paper-2 pb-14 pt-[var(--space-3xl)] lg:pt-[clamp(5rem,18vh,11rem)]">
        <div className="container grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="mb-5">{seoH1}</h1>
            <p className="lead mb-8">{subheading}</p>
            {/* The actions sit under the text, not against the right edge,
                where the persistent dock would land on top of them. */}
            <div className="flex flex-wrap items-center gap-6">
              <GateTrigger source="service" service={serviceSlug}>
                Start a conversation
              </GateTrigger>
              <Link href="/pricing/" className="link">
                What it costs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container">
          <p className="mb-14 max-w-[42ch] font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.25] text-ink">
            {leadParagraph}
          </p>
          <div className="grid gap-x-8 gap-y-8 border-t-2 border-rule-ink pt-10 lg:grid-cols-12">
            <h2 className="lg:col-span-5">
              What {subject} actually {isPlural ? "are" : "is"}
            </h2>
            <div className="prose-body lg:col-span-6 lg:col-start-7">
              <PortableTextRenderer value={whatIsSection} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
        <div className="container">
          <h2 className="mb-10 max-w-[18ch]">
            Who writes about {title.toLowerCase()}
          </h2>
          <ul className="grid gap-x-8 border-t-2 border-rule-ink sm:grid-cols-2">
            {whoNeedsSection.map((item) => (
              <li
                key={item}
                className="border-b border-rule py-5 text-lg text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">From your first message to the work</h2>
          <ol className="counted border-t-2 border-rule-ink lg:col-span-6 lg:col-start-7">
            {processSteps.map((step) => (
              <li key={step} className="border-b border-rule py-5 text-ink">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-rule py-[var(--section-gap-s)]">
        <div className="container grid items-start gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="mb-6">What the weeks after look like</h2>
            <div className="prose-body">
              <PortableTextRenderer value={whatToExpect} />
            </div>
            {service ? (
              <dl className="mt-8 border-t-2 border-rule-ink">
                <div className="flex items-baseline justify-between gap-6 border-b border-rule py-3">
                  <dt className="text-sm text-muted">Starts from</dt>
                  <dd className="num font-medium">{service.priceFrom}</dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-6 border-b border-rule py-3">
                  <dt className="text-sm text-muted">In past work of this kind</dt>
                  <dd className="max-w-[30ch] text-right font-medium">
                    {service.timescale}
                  </dd>
                </div>
              </dl>
            ) : null}
          </div>

          {heroImage ? (
            <figure className="photo lg:col-span-6 lg:col-start-7">
              <Image
                src={heroImage}
                alt={`Materials used in ${title.toLowerCase()}`}
                width={1200}
                height={900}
                sizes="(max-width: 60rem) 100vw, 50vw"
                loading="lazy"
                className="w-full"
              />
              <figcaption>
                Materials the practice uses for this work. Photographed where
                the work is done.
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {testimonials.length ? (
        <section className="border-y border-rule bg-paper-2 py-[var(--section-gap-s)]">
          <div className="container">
            <h2 className="mb-10">What people wrote afterwards</h2>
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
              {testimonials.map((item) => (
                <figure key={item.quote} className="border-t-2 border-rule-ink pt-5">
                  <blockquote className="font-display text-[clamp(1.1rem,1.6vw,1.4rem)] leading-[1.3] text-ink">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-muted">
                    {item.name}, {item.location}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-10 max-w-[58ch] text-sm text-muted">
              Individual experiences, sent to the practice by the people who
              wrote them. They are not a guarantee that the same will happen
              for you.
            </p>
          </div>
        </section>
      ) : null}

      <section className="py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <h2 className="lg:col-span-5">What people ask about {title.toLowerCase()}</h2>
          <div className="border-t-2 border-rule-ink lg:col-span-6 lg:col-start-7">
            {faqItems.map((item) => (
              <details key={item.question} className="group border-b border-rule">
                <summary className="flex cursor-pointer items-baseline justify-between gap-6 py-5 font-medium text-ink">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="prose-body pb-6">
                  <PortableTextRenderer value={item.answer} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band--indigo py-[var(--section-gap-s)]">
        <div className="container grid items-start gap-x-8 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-5">{conversionCopy.heading}</h2>
            <p className="lead mb-8">{conversionCopy.body}</p>
            <GateTrigger source="service" service={serviceSlug}>
              Start a conversation
            </GateTrigger>
          </div>

          {relatedServices.length ? (
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="title-body mb-3 text-paper">
                Work people often ask about alongside this
              </h3>
              <ul>
                {relatedServices.map((related) => (
                  <li key={related.href} className="border-b border-paper/25">
                    <Link
                      href={related.href}
                      className="block py-3 text-paper transition-colors duration-150 hover:text-paper/75"
                    >
                      {related.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
