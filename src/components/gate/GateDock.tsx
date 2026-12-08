"use client";

import { WhatsAppMark } from "@/components/Icon";
import { useGate } from "./GateProvider";

/**
 * The persistent way in, on every page.
 *
 * It replaces three things the old site carried at once: a pulsing green
 * circle, a sticky mobile bar with two competing actions, and a third-party
 * live-chat widget. One affordance, one action, no animation.
 */
export default function GateDock() {
  const { open, panelOpen, state, inlineActive } = useGate();
  // Nothing to dock to while the conversation is already on screen.
  if (panelOpen || inlineActive) return null;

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
