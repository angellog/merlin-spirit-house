"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import GateTrigger from "@/components/gate/GateTrigger";
import { services } from "@/lib/gate/knowledge";

/**
 * Nav: a banner over a bar that retracts on scroll (Hallmark `nav:` field).
 *
 * The banner carries the one thing a visitor needs before anything else — the
 * first conversation costs nothing, and what hour it is where the practitioner
 * is — and scrolls away. The bar stays.
 */

const DESTINATIONS = [
  { href: "/about/", label: "About" },
  { href: "/pricing/", label: "Prices" },
  { href: "/testimonials/", label: "Testimonials" },
  { href: "/blog/", label: "Writing" },
  { href: "/contact/", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  // Both menus are stored as the path they were opened on, so a navigation
  // closes them without an effect that sets state (React's cascading-render
  // rule) and without a stale panel surviving a route change.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [servicesPath, setServicesPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const servicesOpen = servicesPath === pathname;
  const setMenuOpen = (open: boolean) => setMenuPath(open ? pathname : null);
  const setServicesOpen = (open: boolean) => setServicesPath(open ? pathname : null);
  const [retracted, setRetracted] = useState(false);
  const lastY = useRef(0);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        // Only retract once the banner has gone; above that the bar is still
        // part of the page rather than chrome covering it.
        setRetracted(y > 160 && y > lastY.current);
        lastY.current = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (event: MouseEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesPath(null);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [servicesOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div className="border-b border-rule bg-paper-2">
        <div className="container py-2">
          <p className="text-sm text-ink-2">
            The first conversation is free, and nothing is promised in it.
          </p>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="sticky top-0 border-b-2 border-rule-ink bg-paper transition-transform duration-200 ease-out"
        style={{
          zIndex: "var(--z-sticky-nav)",
          transform: retracted ? "translateY(-101%)" : "translateY(0)",
        }}
      >
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Merlin Spirit House, home"
            className="whitespace-nowrap font-display text-xl leading-none text-ink"
          >
            Merlin Spirit House
          </Link>

          <div className="hidden items-center gap-6 xl:flex">
            <div ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                className="flex h-11 items-center gap-1 whitespace-nowrap text-sm font-medium text-ink"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                The work
                <Icon name="chevron-down" size={16} />
              </button>
              {servicesOpen ? (
                <div className="absolute left-0 top-full mt-2 w-64 border border-rule-ink bg-paper py-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      href={service.path}
                      className={`block px-4 py-2 text-sm transition-colors duration-150 hover:bg-paper-2 ${
                        isActive(service.path) ? "font-medium text-accent" : "text-ink"
                      }`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {DESTINATIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-11 items-center whitespace-nowrap text-sm transition-colors duration-150 hover:text-accent ${
                  isActive(item.href) ? "font-medium text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <GateTrigger source="nav" className="btn">
              Start a conversation
            </GateTrigger>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-ink xl:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close the menu" : "Open the menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          className="fixed inset-0 overflow-y-auto bg-paper xl:hidden"
          style={{ zIndex: "var(--z-modal)" }}
        >
          <div className="container flex h-16 items-center justify-between border-b-2 border-rule-ink">
            <Link href="/" className="font-display text-xl text-ink">
              Merlin Spirit House
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center text-ink"
              aria-label="Close the menu"
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="close" size={24} />
            </button>
          </div>

          <div className="container py-6">
            <h2 className="title-body mb-3 text-muted">The work</h2>
            <ul className="mb-8 border-t border-rule">
              {services.map((service) => (
                <li key={service.path} className="border-b border-rule">
                  <Link href={service.path} className="block py-3 text-ink">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mb-8 border-t border-rule">
              {DESTINATIONS.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <Link href={item.href} className="block py-3 text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <GateTrigger source="nav" className="btn w-full">
              Start a conversation
            </GateTrigger>
          </div>
        </div>
      ) : null}
    </>
  );
}
