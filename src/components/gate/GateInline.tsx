"use client";

import { useCallback } from "react";
import GateConversation from "./GateConversation";
import { useGate } from "./GateProvider";

/**
 * The conversation where the page's job puts it: inside the hero, open and
 * already asking, rather than hidden behind a bubble in the corner.
 *
 * Registering the node lets a trigger elsewhere on the page decide between
 * focusing this and opening the panel, so one conversation is never shown
 * twice with two live composers.
 */
export default function GateInline() {
  const { registerInline, panelOpen } = useGate();

  // The return matters: registerInline hands back a cleanup that disconnects
  // its IntersectionObserver, and React 19 only calls it if the ref callback
  // returns it. Dropping it left one live observer per mount, in the very
  // mechanism that decides whether the floating dock may cover the page.
  const ref = useCallback(
    (node: HTMLDivElement | null) => registerInline(node),
    [registerInline]
  );

  return (
    <div ref={ref}>
      <GateConversation variant="inline" disabled={panelOpen} />
    </div>
  );
}
