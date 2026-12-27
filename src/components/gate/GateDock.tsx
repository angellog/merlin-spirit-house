"use client";

import { usePathname } from "next/navigation";

import { WhatsAppMark } from "@/components/Icon";
import { useGate } from "./GateProvider";

/**
 * Pages where a floating button must not sit on top of the content.
 *
 * /pay/ earns its place here: at 1280x720 the dock covered the line "The
 * practice will never message you asking for a payment you were not
 * expecting", which is the anti-fraud warning on a page about money. A
 * chat button is not worth obscuring that, and the page already offers the
 * gate in its own copy and in the navigation.
 */
const NO_DOCK = ["/pay"];

/**
 * The persistent way in, on every page.
 *
 * It replaces three things the old site carried at once: a pulsing green
 * circle, a sticky mobile bar with two competing actions, and a third-party
 * live-chat widget. One affordance, one action, no animation.
 */
export default function GateDock() {
  const { open, panelOpen, state, inlineActive } = useGate();
  const pathname = usePathname();

  // Nothing to dock to while the conversation is already on screen.
  if (panelOpen || inlineActive) return null;
  if (NO_DOCK.some((path) => pathname === path || pathname.startsWith(`${path}/`))) return null;

  const resuming = state.turn > 0 && state.status === "asking";

  return (
    <>
      {/* Phones: a bar at the foot, where a thumb already is. */}
      <div
        className="fixed inset-x-0 bottom-0 border-t border-accent-2 bg-accent px-4 py-3 xl:hidden"
        style={{ zIndex: "var(--z-sticky)" }}
      >
        <button
          type="button"
          onClick={() => open("mobile-bar")}
          className="flex w-full items-center justify-center gap-2 text-paper"
        >
          <WhatsAppMark size={18} />
          <span className="font-medium">
            {resuming ? "Carry on where you stopped" : "Talk to the practice"}
          </span>
        </button>
      </div>

      {/* Desktop: a square tab in the corner, not a circle in mid-air. */}
      <button
        type="button"
        onClick={() => open("float")}
        className="btn fixed bottom-8 right-8 hidden xl:inline-flex"
        style={{ zIndex: "var(--z-sticky)" }}
      >
        <WhatsAppMark size={18} />
        {resuming ? "Carry on where you stopped" : "Talk to the practice"}
      </button>
    </>
  );
}
