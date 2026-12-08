import Link from "next/link";
import GateTrigger from "@/components/gate/GateTrigger";
import { services } from "@/lib/gate/knowledge";

/**
 * Footer: a mast — the wordmark large over the links (Hallmark `footer:`).
 *
 * It carries every destination on the site, so the nav can stay to five.
 */

const CLIENT_EMAIL =
  process.env.NEXT_PUBLIC_CLIENT_EMAIL || "contact@merlinspirithouse.com";
const CLIENT_NAME = process.env.NEXT_PUBLIC_CLIENT_NAME ?? "";
const CLIENT_TITLE = process.env.NEXT_PUBLIC_CLIENT_TITLE ?? "";
const CLIENT_LOCATION =
  process.env.NEXT_PUBLIC_CLIENT_LOCATION || "Kampala, Uganda";

const PAGES = [
  { href: "/about/", label: "About the practice" },
  { href: "/pricing/", label: "Prices" },
  { href: "/consultation/", label: "The free consultation" },
  { href: "/testimonials/", label: "What clients said" },
  { href: "/faq/", label: "Questions" },
  { href: "/blog/", label: "Writing" },
  { href: "/contact/", label: "Contact" },
];

const LEGAL = [
  { href: "/privacy-policy/", label: "Privacy" },
  { href: "/disclaimer/", label: "What this is and is not" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-rule-ink bg-paper-2">
      <div className="container py-16">
        <h2 className="mb-2 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] text-ink">
          Merlin Spirit House
        </h2>
        <p className="mb-12 max-w-[46ch] text-ink-2">
          {[CLIENT_TITLE, CLIENT_NAME].filter(Boolean).join(" ")}, traditional
          spiritual work from {CLIENT_LOCATION}, by private consultation.
        </p>

        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="title-body mb-3 text-muted">The work</h3>
            <ul>
              {services.map((service) => (
                <li key={service.path} className="border-b border-rule">
                  <Link
                    href={service.path}
                    className="block py-2 transition-colors duration-150 hover:text-accent"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="title-body mb-3 text-muted">The practice</h3>
            <ul>
              {PAGES.map((page) => (
                <li key={page.href} className="border-b border-rule">
                  <Link
                    href={page.href}
                    className="block py-2 transition-colors duration-150 hover:text-accent"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="title-body mb-3 text-muted">Reaching him</h3>
            <p className="mb-4 max-w-[36ch] text-ink-2">
              Every message goes through the same five questions first, so he
              reads a situation rather than a greeting.
            </p>
            <GateTrigger source="close" className="btn mb-4">
              Start a conversation
            </GateTrigger>
            <p className="text-sm text-muted">
              Or write to{" "}
              <a className="link" href={`mailto:${CLIENT_EMAIL}`}>
                {CLIENT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm text-muted">
          <p>
            Merlin Spirit House, {year}. For adults. Nothing here replaces
            medical, legal or financial advice, and no outcome is guaranteed.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {LEGAL.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-150 hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
