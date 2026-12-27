"use client";

import { usePathname } from "next/navigation";
import GateProvider from "./GateProvider";
import GatePanel from "./GatePanel";
import GateDock from "./GateDock";
import { isServiceSlug } from "@/lib/gate/knowledge";
import type { GateSource, ServiceSlug } from "@/lib/gate/types";

/**
 * Mounts the gate for the whole site and tells it where the visitor is
 * standing, so the opening line can name the page that drew them the way a
 * WhatsApp prefill used to (`content/knowledge/06-whatsapp-playbook.md`).
 */

const SOURCES: Record<string, GateSource> = {
  "/": "hero",
  "/pricing/": "pricing",
  "/consultation/": "consultation",
  "/contact/": "contact",
};

function contextOf(pathname: string): { source: GateSource; service?: ServiceSlug } {
  const slug = pathname.replace(/^\/|\/$/g, "");
  if (isServiceSlug(slug)) return { source: "service", service: slug };
  if (pathname.startsWith("/blog")) return { source: "blog" };
  return { source: SOURCES[pathname] ?? "float" };
}

export default function GateRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { source, service } = contextOf(pathname);

  return (
    <GateProvider key={service ?? source} defaultSource={source} defaultService={service}>
      {children}
      <GateDock />
      <GatePanel />
    </GateProvider>
  );
}
