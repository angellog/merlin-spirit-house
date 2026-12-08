"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/Icon";
import GateConversation from "./GateConversation";
import { useGate } from "./GateProvider";

/**
 * The conversation as a dialog, for every page that does not host it inline.
 *
 * Full height on a phone, a panel against the right edge on a desktop. It
 * renders the same state as the inline mount, so opening it never restarts
 * anything.
 */
export default function GatePanel() {
  const { panelOpen, close } = useGate();
  const panel = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!panelOpen) return;

    restoreFocus.current = document.activeElement as HTMLElement | null;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    // Focus the composer, not the close button: the visitor opened this to
    // say something.
    const target =
      panel.current?.querySelector<HTMLElement>("[data-gate-focus]") ??
      panel.current;
    target?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, summary, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
      restoreFocus.current?.focus();
    };
  }, [panelOpen]);

  if (!panelOpen) return null;

  return (
    <div className="fixed inset-0" style={{ zIndex: "var(--z-modal)" }}>
      <button
        type="button"
        aria-label="Close the conversation"
        className="absolute inset-0 w-full cursor-default bg-ink/40"
        onClick={close}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Talk to the practice"
        tabIndex={-1}
        className="absolute inset-0 flex flex-col bg-paper sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[min(440px,100vw)] sm:border-l sm:border-rule-ink"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close the conversation"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center text-muted transition-colors duration-150 hover:text-ink"
        >
          <Icon name="close" />
        </button>
        <GateConversation variant="panel" />
      </div>
    </div>
  );
}
