import JsonLd from "@/components/JsonLd";
import Hero from "@/components/home/Hero";
import WhoSection from "@/components/home/WhoSection";
import WorkIndex from "@/components/home/WorkIndex";
import PriceTable from "@/components/home/PriceTable";
import TimeScale from "@/components/home/TimeScale";
import LimitsBand from "@/components/home/LimitsBand";
import BeliefStatement from "@/components/home/BeliefStatement";
import CloseSection from "@/components/home/CloseSection";
import { business, services } from "@/lib/gate/knowledge";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";
const clientWhatsapp = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP || "+256788546704";
const clientYears = process.env.NEXT_PUBLIC_CLIENT_YEARS || "13";
const clientDomain =
  process.env.NEXT_PUBLIC_SITE_URL || "https://merlinspirithouse.com";

/**
 * Shape: Conversational FAQ. Each section below the hero is a question a
 * sceptical visitor actually asks, answered in the order they ask it.
 *
 * The FAQPage schema that used to sit here has moved to `/faq/`, which is the
 * page that shows those questions: structured data has to describe what is
 * visible, and the home page no longer lists them.
 */
export default function HomePage() {
  // The practice has no photograph of the practitioner. Rather than pass off
  // a picture of a herb bowl as a portrait, as the old markup did, the
  // organisation's image is the work's own material.
  const practiceImage = `${clientDomain}/images/practice/hands-and-divination-set.jpg`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description:
      "Traditional spiritual work by private consultation from Kampala, for clients in Britain, Ireland, western Europe and beyond. The first conversation is free and no outcome is guaranteed.",
    url: clientDomain,
    telephone: clientWhatsapp,
    email: process.env.NEXT_PUBLIC_CLIENT_EMAIL || "contact@merlinspirithouse.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    priceRange: "$$",
    image: practiceImage,
    areaServed: business.serves.map((name) => ({ "@type": "Country", name })),
    sameAs: [`https://wa.me/${clientWhatsapp.replace(/[^0-9]/g, "")}`],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Spiritual services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${clientDomain}${service.path}`,
        },
      })),
    },
  };

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: `${clientTitle} ${clientName}`,
    jobTitle: business.role,
    description: `Born into a lineage of traditional healers, ${clientTitle} ${clientName} has practised ancestral spiritual work for over ${clientYears} years from Kampala, mostly for clients in Britain, Ireland and western Europe.`,
    url: `${clientDomain}/about/`,
    // No `image`. Schema.org Person.image means a picture OF that person, and
    // Google renders it as a headshot. The only photographs here are of the
    // work — hands, the shrine, an offering bowl — and passing one off as his
    // likeness in structured data is the same kind of claim this site spent
    // its redesign removing. It goes back the day a portrait exists.
    worksFor: {
      "@type": "Organization",
      name: business.name,
      url: clientDomain,
    },
    knowsAbout: [
      ...services.map((service) => service.name),
      "Traditional African healing",
      "West African Vodun",
      "Ancestral spiritual work",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={personSchema} />
      <Hero />
      <WhoSection />
      <WorkIndex />
      <PriceTable />
      <TimeScale />
      <LimitsBand />
      <BeliefStatement />
      <CloseSection />
    </>
  );
}
