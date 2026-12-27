"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { advance, createGate, currentPrompt } from "@/lib/gate/machine";
import { classify } from "@/lib/gate/safety";
import { promptFor } from "@/lib/gate/script";
import type {
  GateAssist,
  GateSource,
  GateState,
  ServiceSlug,
  StepId,
} from "@/lib/gate/types";

/**
 * Holds the one conversation.
 *
 * There is a single gate per visit, however many places on the page can open
 * it: a visitor who starts in the hero and later taps the floating button
 * continues the same conversation rather than being asked the same five
 * questions twice.
 *
 * The conversation lives in `sessionStorage`, so moving between pages of the
 * site does not lose it, and closing the tab does. Nothing reaches the
 * practice until the visitor consents at the end.
 */

const DRAFT_KEY = "msh.gate.draft.v1";

interface GateContextValue {
  state: GateState;
  /** True while the panel dialog is showing. */
  panelOpen: boolean;
  /** True while a turn is in flight. */
  pending: boolean;
  open: (source: GateSource, service?: ServiceSlug) => void;
  close: () => void;
  send: (text: string, options?: { decline?: boolean; consented?: boolean }) => void;
  restart: () => void;
  /**
   * Registered by the inline mount so triggers know it exists. Returns the
   * cleanup that disconnects the observer; the caller must return it from
   * its ref callback or the observer is never disconnected.
   */
  registerInline: (node: HTMLElement | null) => (() => void) | undefined;
  inlineActive: boolean;
  /** Records that the practice's copy has been sent, on the persisted state. */
  markLeadSent: () => void;
}

const GateContext = createContext<GateContextValue | null>(null);

export function useGate(): GateContextValue {
  const context = useContext(GateContext);
  if (!context) {
    throw new Error("useGate must be used inside <GateProvider>");
  }
  return context;
}

function readDraft(): GateState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GateState;
    // A draft from an older build would restart mid-conversation on a step the
    // script no longer has, so it is discarded rather than repaired.
    if (!parsed || typeof parsed !== "object" || !parsed.stepId) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeDraft(state: GateState): void {
  try {
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(state));
  } catch {
    // A private window with storage disabled is a supported way to use this.
  }
}

function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    /* as above */
  }
}

/** Reports a gate event to GA4 when analytics is configured. */
function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, { event_category: "Gate", ...params });
}

export default function GateProvider({
  children,
  defaultSource = "float",
  defaultService,
}: {
  children: React.ReactNode;
  defaultSource?: GateSource;
  defaultService?: ServiceSlug;
}) {
  const [state, setState] = useState<GateState>(() =>
    createGate({ source: defaultSource, service: defaultService })
  );
  const [panelOpen, setPanelOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [inlineActive, setInlineActive] = useState(false);
  const inlineRef = useRef<HTMLElement | null>(null);
  // The callbacks below need the live state without being rebuilt on every
  // turn. Written in an effect rather than during render: event handlers run
  // after effects have flushed, so the ref is always current where it is read.
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Restore after hydration rather than during it. sessionStorage cannot be
  // read in the initialiser without the server and client markup disagreeing,
  // and adjusting state during the first client render would commit different
  // DOM than the server sent. This is the "subscribe to an external system"
  // case the rule carves out: it runs once, on mount, and cascades nothing.
  useEffect(() => {
    const draft = readDraft();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (draft) setState(draft);
  }, []);

  useEffect(() => {
    if (state.turn > 0 || state.status !== "asking") writeDraft(state);
  }, [state]);

  // Two doors to the same conversation must never be open at once: the dock
  // is a fixed tab in the same corner as the inline composer's own Send
  // button, and it was landing on top of it. It hides while the inline gate
  // is on screen and comes back once the visitor has scrolled past it.
  const registerInline = useCallback((node: HTMLElement | null) => {
    inlineRef.current = node;
    setInlineActive(false);
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInlineActive(entry.isIntersecting),
      { rootMargin: "-80px 0px -80px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const open = useCallback(
    (source: GateSource, service?: ServiceSlug) => {
      const current = stateRef.current;

      // A conversation already under way is never restarted by a second tap.
      if (current.turn === 0 && current.status === "asking") {
        setState(createGate({ source, service: service ?? current.service }));
      }
      track("gate_open", { event_label: source, gate_source: source });

      const inline = inlineRef.current;
      if (inline) {
        const box = inline.getBoundingClientRect();
        const visible = box.top < window.innerHeight * 0.8 && box.bottom > 80;
        if (visible) {
          inline.querySelector<HTMLElement>("[data-gate-focus]")?.focus();
          return;
        }
      }
      setPanelOpen(true);
    },
    []
  );

  const close = useCallback(() => {
    setPanelOpen(false);
    const current = stateRef.current;
    if (current.status === "asking" && current.turn > 0) {
      track("gate_abandoned", {
        event_label: current.stepId,
        gate_step: current.stepId,
      });
    }
  }, []);

  const restart = useCallback(() => {
    clearDraft();
    setState(
      createGate({
        source: stateRef.current.source,
        service: stateRef.current.service,
      })
    );
  }, []);

  /**
   * Records that the practice's copy has gone, on the state that persists.
   *
   * The caller does the in-mount dedupe with its own ref; this flag is what
   * survives into sessionStorage, so a remount on another page sees that the
   * send already happened instead of repeating a disclosure the visitor
   * consented to once.
   */
  const markLeadSent = useCallback(() => {
    setState((live) => (live.leadSent ? live : { ...live, leadSent: true }));
  }, []);

  const send = useCallback(
    (text: string, options?: { decline?: boolean; consented?: boolean }) => {
      const current = stateRef.current;
      if (current.status !== "asking") return;

      const stepId = current.stepId;
      const prompt = currentPrompt(current);

      if (options?.decline) {
        setState(advance(current, { text: "", action: "decline" }));
        track("gate_declined", { event_label: stepId, gate_step: stepId });
        return;
      }

      if (stepId === "consent") {
        const next = advance(current, {
          text,
          action: "consent",
          consented: options?.consented,
        });
        setState(next);
        track(next.status === "handoff" ? "gate_qualified" : "gate_declined", {
          event_label: next.status,
          gate_service: next.recommendation?.slug ?? "none",
        });
        return;
      }

      // The scripted turn is applied at once so the visitor is never waiting
      // on a network call; the model's sentence, when there is one, arrives
      // after and is dropped if the conversation has already moved past it.
      const immediate = advance(current, { text });
      setState(immediate);
      track("gate_step", { event_label: stepId, gate_step: stepId });

      if (immediate.status === "care") {
        track("gate_care", {
          event_label: immediate.careReason ?? "unknown",
          gate_reason: immediate.careReason ?? "unknown",
        });
        return;
      }

      if (!prompt || prompt.kind === "consent") return;

      setPending(true);
      const priorAnswers = (Object.keys(current.answers) as StepId[]).map(
        (key) => ({
          question: promptFor(key, current.service).question,
          answer: String(current.answers[key as keyof typeof current.answers] ?? ""),
        })
      );

      void fetch("/api/gate/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stepId,
          question: prompt.question,
          answer: text,
          priorAnswers,
        }),
      })
        .then((response) => (response.ok ? response.json() : null))
        .then((payload: { assist?: GateAssist } | null) => {
          const assist = payload?.assist;
          if (!assist) return;

          // The service guess is kept for the handoff, where it breaks a tie
          // between two services the local scorer rated equally. It was
          // being returned and dropped, which left that tie-break
          // unreachable and the call paying for an answer nothing read.
          if (assist.service) {
            setState((live) =>
              live.assistService === assist.service
                ? live
                : { ...live, assistService: assist.service }
            );
          }

          // A flag the local patterns missed still binds, even though the
          // scripted turn has already run. Only a stop-severity flag acts
          // here: a redirect belongs to the turn that produced it, and
          // replaying it now would re-ask the question the visitor just
          // answered.
          const stop = classify(assist.flags ?? []).stop;
          if (!stop) return;
          setState((live) => {
            if (live.status !== "asking") return live;
            return advance(live, { text: "", assist: { flags: [stop] } });
          });
        })
        .catch(() => {
          /* the scripted conversation has already continued */
        })
        .finally(() => setPending(false));
    },
    []
  );

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen, close]);

  const value = useMemo<GateContextValue>(
    () => ({
      state,
      panelOpen,
      pending,
      open,
      close,
      send,
      restart,
      registerInline,
      inlineActive,
      markLeadSent,
    }),
    [
      state,
      panelOpen,
      pending,
      open,
      close,
      send,
      restart,
      registerInline,
      inlineActive,
      markLeadSent,
    ]
  );

  return <GateContext.Provider value={value}>{children}</GateContext.Provider>;
}
