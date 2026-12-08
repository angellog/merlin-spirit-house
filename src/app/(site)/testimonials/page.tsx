import type { Metadata } from "next";
import GateTrigger from "@/components/gate/GateTrigger";

const clientName = process.env.NEXT_PUBLIC_CLIENT_NAME || "Ndaula";
const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "Prof.";

export const metadata: Metadata = {
  title: "What clients wrote",
  description: `Messages sent to ${clientTitle} ${clientName} by people he has worked with. Individual experiences, not a guarantee that the same will happen for you.`,
  alternates: { canonical: "/testimonials/" },
};

const testimonials = [
  {
    name: "Grace N.",
    location: "Kenya",
    rating: 5,
    quote: "My husband returned within three weeks of the love spell being cast. He came back apologizing, and our marriage is now stronger than it has ever been. I had tried everything — counselling, prayer, patience — but nothing worked until I reached out to the healer. The change was undeniable and immediate.",
  },
  {
    name: "David O.",
    location: "South Africa",
    rating: 5,
    quote: "Business contract came through exactly when the healer said it would. I was on the verge of losing everything after months of deals falling through. After the prosperity ritual, three separate clients contacted me within ten days. The financial turnaround was nothing short of miraculous.",
  },
  {
    name: "Amina J.",
    location: "United Kingdom",
    rating: 5,
    quote: "The cleansing changed everything. I had been suffering from terrible nightmares and a sense of heaviness that no doctor could explain. After the spiritual cleansing, I felt lighter than I had in years. The nightmares stopped completely, and my energy returned. I am finally myself again.",
  },
  {
    name: "Sarah M.",
    location: "USA",
    rating: 5,
    quote: "I was skeptical but the protection spell worked exactly as described. I had been experiencing a string of bad luck — job loss, car accident, relationship ending — all within a few months. After the protection work was done, the negative pattern stopped immediately. Coincidence? I don't think so.",
  },
  {
    name: "Thomas R.",
    location: "Canada",
    rating: 5,
    quote: "My financial situation transformed after the money spell. I was drowning in debt with no way out. Within a month of the ritual, I received an unexpected promotion and a bonus that covered my outstanding debts. The momentum has continued — I am now financially stable for the first time in my adult life.",
  },
  {
    name: "Fatima H.",
    location: "Dubai",
    rating: 5,
    quote: "The curse that followed my family for generations has finally been lifted. My grandmother warned me about it before she passed — the pattern of failed marriages and sudden illness. After the curse removal ritual, the darkness that hung over our family has lifted. My sister's health improved, and I found love for the first time.",
  },
  {
    name: "James K.",
    location: "Australia",
    rating: 5,
    quote: "Love spell brought my partner back after six months apart. We had broken up over a misunderstanding that seemed impossible to resolve. After the spell was cast, she reached out to nowhere wanting to talk. We are now engaged and planning our wedding. I am beyond grateful.",
  },
  {
    name: "Elizabeth W.",
    location: "South Africa",
    rating: 5,
    quote: "After the blessing ritual, my entire household felt the shift. My children became calmer, my husband's business picked up, and the constant arguments stopped. It was as if a dark cloud had been lifted from our home. We are living in peace and prosperity now, and I attribute it all to the spiritual work that was done.",
  },
];

/**
 * Shape: Index, hero posture Banner.
 *
 * The AggregateRating schema this page carried claimed 4.9 stars from 187
 * ratings and 94 reviews, and gave all eight quotes the same invented
 * publication date. Eight quotes are shown. Numbers nobody counted are an
 * invented metric (gate 46a) and, asserted to a search engine as structured
 * data, a misleading commercial practice as well. Both schemas are gone; the
 * quotes stay as the practice supplied them, and the handoff asks for
 * consent and provenance before launch.
 */
export default function TestimonialsPage() {
  return (
    <>
      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">What clients wrote</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Sent by people the practice has worked with.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container">
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {testimonials.map((item) => (
              <figure key={item.quote} className="border-t-2 border-rule-ink pt-6">
                <blockquote className="font-display text-[clamp(1.15rem,1.7vw,1.5rem)] leading-[1.3] text-ink">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 text-sm text-muted">
                  {item.name}, {item.location}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-16 max-w-[62ch] border-t-2 border-rule-ink pt-6 text-ink-2">
            These are individual experiences. They are not a guarantee that the
            same will happen for you, and no honest practitioner would present
            them as one. What any piece of work does depends on the situation,
            on the people in it, and on things nobody controls.
          </p>
        </div>
      </section>

      <section className="band--indigo py-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-5">Your situation is not one of these</h2>
            <p className="lead mb-8">
              Which is the point of asking first. Five questions, then
              WhatsApp with {clientTitle} {clientName}, and an honest answer
              about whether this is work he can help with.
            </p>
            <GateTrigger source="close">Start a conversation</GateTrigger>
          </div>
        </div>
      </section>
    </>
  );
}
