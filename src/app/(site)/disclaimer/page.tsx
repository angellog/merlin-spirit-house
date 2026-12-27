import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What this work is and is not",
  description:
    "The limits of the spiritual services offered by Merlin Spirit House: no guaranteed outcome, no substitute for medical, psychological, legal or financial advice.",
  alternates: { canonical: "/disclaimer/" },
};

/**
 * Shape: Long Document, hero posture Banner.
 *
 * The wording is the practice's own, kept as written. The only change is
 * punctuation: em dashes replaced with commas, which alters no term.
 */
const PARAGRAPHS = [
  "The spiritual healing, consultation, and ritual services provided through this website are intended for spiritual guidance, emotional support, and personal insight. These services are rooted in traditional African spiritual practice and are offered as an alternative or complementary approach to personal well-being.",
  "Results from spiritual work cannot be guaranteed with absolute certainty. The effectiveness of any ritual, spell, or spiritual practice depends on numerous factors including the nature of the situation, the individuals involved, and spiritual forces beyond human control. Testimonials and success stories shared on this website represent individual experiences and are not a guarantee that you will achieve the same results.",
  "Our services are not a substitute for professional medical, psychological, legal, or financial advice. If you are experiencing a medical or psychiatric emergency, please contact your healthcare provider or emergency services immediately. Spiritual healing should be viewed as complementary to, not a replacement for, conventional professional care.",
  "By engaging our services, you acknowledge that you do so voluntarily and assume full responsibility for any decisions made based on the guidance received. You understand that spiritual practices involve an element of faith and that outcomes cannot be scientifically verified in all cases.",
  "All consultations and communications are treated as confidential, but we cannot guarantee the security of information transmitted over the internet. You are encouraged to share only what you are comfortable disclosing.",
  "The content on this website, including articles, blog posts, and descriptions of services, is provided for informational purposes only and should not be construed as professional advice of any kind. The information presented reflects traditional spiritual beliefs and practices and is not presented as scientifically validated fact.",
  "Payment for spiritual services is for the time, expertise, and materials involved in the practice. No refund is guaranteed, though legitimate concerns will be addressed on a case-by-case basis. Prices and availability of services may change without notice.",
  "Services are offered to adults only. By using this website and engaging our services, you agree to this disclaimer in its entirety. If you do not agree, please do not use our services.",
];

export default function DisclaimerPage() {
  return (
    <>
      <section className="border-b border-rule bg-paper-2 pb-[var(--space-xl)] pt-[var(--section-gap-s)]">
        <div className="container grid gap-x-8 gap-y-6 lg:grid-cols-12">
          <h1 className="lg:col-span-6">What this work is and is not</h1>
          <p className="lead lg:col-span-5 lg:col-start-8">
            Results vary. No outcome is guaranteed.
          </p>
        </div>
      </section>

      <section className="pb-[var(--section-gap-s)] pt-[var(--space-3xl)]">
        <div className="container">
          <div className="prose-body border-t-2 border-rule-ink pt-10">
            {PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            <Link href="/privacy-policy/" className="link">
              What this website collects
            </Link>
            <Link href="/" className="link">
              Back to the start
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
