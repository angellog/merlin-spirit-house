"use client";

import { WhatsAppMark } from "@/components/Icon";
import type { GateSource, ServiceSlug } from "@/lib/gate/types";
import { useGate } from "./GateProvider";

/**
 * Every WhatsApp affordance on the site.
 *
 * None of them is a link to `wa.me`. The practice's number is reached only
 * after the five questions, which is the whole point: the practitioner's
 * phone is a scarce resource, and a conversation that arrives already
 * understood is worth more to both sides than a cold "hi".
 */
export default function GateTrigger({
  source,
  service,
  children,
  className = "btn",
  showMark = true,
}: {
  source: GateSource;
  service?: ServiceSlug;
  children: React.ReactNode;
  className?: string;
  showMark?: boolean;
}) {
  const { open } = useGate();
  return (
    <button type="button" className={className} onClick={() => open(source, service)}>
      {showMark ? <WhatsAppMark size={18} /> : null}
      {children}
    </button>
  );
}
