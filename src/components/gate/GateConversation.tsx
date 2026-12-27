"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon, { WhatsAppMark } from "@/components/Icon";
import { currentPrompt, progress } from "@/lib/gate/machine";
import { buildHandoffUrl, buildLead, buildPrefill } from "@/lib/gate/handoff";
import { CARE_REPLIES, HELPLINES } from "@/lib/gate/safety";
import { CONSENT_TEXT } from "@/lib/gate/script";
import type { GateState } from "@/lib/gate/types";
import { useGate } from "./GateProvider";

const WHATSAPP = process.env.NEXT_PUBLIC_CLIENT_WHATSAPP ?? "";

/**
 * The conversation itself, rendered the same whether it sits in the home
 * page's hero or inside the panel dialog. One conversation, two placements.
 */
export default function GateConversation({
  variant,
  disabled = false,
}: {
  variant: "inline" | "panel";
  disabled?: boolean;
}) {
  const { state, send, pending, restart } = useGate();
  const prompt = currentPrompt(state);
  const scroller = useRef<HTMLDivElement>(null);
  const lastTurn = useRef(state.turn);

  // The transcript follows the conversation down, but never on first paint:
  // a page that scrolls itself before the visitor has read anything is worse
  // than one that does not move.
  useEffect(() => {
    if (state.turn === lastTurn.current) return;
    lastTurn.current = state.turn;
    const node = scroller.current;
    if (!node) return;
    node.scrollTo({
      top: node.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [state.turn]);

  const { done, total } = progress(state);

  return (
    <div
      data-testid="gate"
      data-gate-status={state.status}
      className={
        variant === "inline"
          ? "flex flex-col border border-rule bg-paper"
          : "flex h-full flex-col bg-paper"
      }
    >
      {/* No label over the conversation: the first line says what this is,
          and a heading above it would only announce it (gate 54). The counter
          is the one thing the transcript cannot say for itself. */}
      {state.status === "asking" ? (
        <p className="border-b-2 border-rule-ink px-5 py-3 text-sm text-muted">
          Question {Math.min(done + 1, total)} of {total}
        </p>
      ) : null}

      <div
        ref={scroller}
        // The panel fills the dialog; the hero's copy takes the .gate-band
        // height, so `flex-1` must not override it with a zero basis.
        className={
          variant === "inline"
            ? "gate-band overflow-y-auto px-5 py-5"
            : "flex-1 overflow-y-auto px-5 py-5"
        }
        // The transcript scrolls once the conversation is a few turns old.
        // Without a tabindex a keyboard-only user can reach the composer but
        // cannot scroll back to read what they were asked — so it needs to
        // be focusable, and needs a name once it is.
        tabIndex={0}
        role="group"
        aria-label="The conversation so far"
      >
        {/* The transcript announces its own additions. A separate live
            region repeating the last line would read everything twice. */}
        <ol aria-live="polite" className="flex flex-col gap-4">
          {state.messages.map((message) => (
            <li
              key={message.id}
              className={
                message.author === "assistant"
                  ? message.care
                    ? "border-l-2 border-accent bg-care px-4 py-3"
                    : ""
                  : "border-l-2 border-accent bg-paper-3 px-4 py-3"
              }
            >
              <p
                className={
                  message.author === "assistant"
                    ? "max-w-[46ch] text-ink"
                    : "max-w-[46ch] font-medium text-ink-2"
                }
              >
                {message.text}
              </p>
            </li>
          ))}
        </ol>

        {state.status === "care" ? <CareBlock state={state} /> : null}
        {state.status === "handoff" ? <HandoffBlock state={state} /> : null}
        {state.status === "nurture" ? <NurtureBlock onRestart={restart} /> : null}
      </div>

      {prompt && !disabled ? (
        <Composer
          key={prompt.stepId}
          prompt={prompt}
          pending={pending}
          onSend={send}
        />
      ) : null}

      {disabled ? (
        <p className="border-t border-rule px-5 py-4 text-sm text-muted">
          The conversation is open in the panel.
        </p>
      ) : null}
    </div>
  );
}

function Composer({
  prompt,
  pending,
  onSend,
}: {
  prompt: NonNullable<ReturnType<typeof currentPrompt>>;
  pending: boolean;
  onSend: (text: string, options?: { decline?: boolean; consented?: boolean }) => void;
}) {
  const [value, setValue] = useState("");
  const [empty, setEmpty] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);

  if (prompt.kind === "consent") {
    return (
      <div className="border-t-2 border-rule-ink px-5 py-5">
        <p className="mb-4 max-w-[52ch] text-sm text-muted">{prompt.note}</p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            data-gate-focus
            className="btn"
            onClick={() => onSend(CONSENT_TEXT, { consented: true })}
          >
            <WhatsAppMark size={18} />
            {CONSENT_TEXT}
          </button>
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => onSend("", { consented: false })}
          >
            Not now
          </button>
        </div>
      </div>
    );
  }

  const submit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setEmpty(true);
      field.current?.focus();
      return;
    }
    setEmpty(false);
    onSend(trimmed);
    setValue("");
    // Returning focus keeps a keyboard or screen-reader user in the flow.
    window.requestAnimationFrame(() => field.current?.focus());
  };

  return (
    <form
      className="border-t-2 border-rule-ink px-5 py-5"
      onSubmit={(event) => {
        event.preventDefault();
        submit(value);
      }}
    >
      {prompt.choices ? (
        <div className="mb-4 flex flex-wrap gap-2">
          {prompt.choices.map((choice) => (
            <button
              key={choice.value}
              type="button"
              className="min-h-11 border border-rule-ink px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:bg-paper-2"
              onClick={() => submit(choice.value)}
            >
              {choice.label}
            </button>
          ))}
        </div>
      ) : null}

      <label className="visually-hidden" htmlFor={`gate-${prompt.stepId}`}>
        {prompt.question}
      </label>
      <textarea
        id={`gate-${prompt.stepId}`}
        ref={field}
        data-gate-focus
        name={prompt.stepId}
        value={value}
        rows={prompt.kind === "text" ? 3 : 2}
        placeholder={prompt.placeholder}
        autoComplete="off"
        onChange={(event) => {
          setValue(event.target.value);
          if (empty) setEmpty(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submit(value);
          }
        }}
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="field-note" data-state={empty ? "error" : undefined}>
          {empty ? "Write something first, however short." : pending ? "" : prompt.note}
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-11 items-center text-sm font-medium text-muted underline underline-offset-4 transition-colors duration-150 hover:text-ink"
            onClick={() => onSend("", { decline: true })}
          >
            Stop here
          </button>
          <button type="submit" className="btn">
            Send
            <Icon name="send" size={18} />
          </button>
        </div>
      </div>
    </form>
  );
}

function CareBlock({ state }: { state: GateState }) {
  const reason = state.careReason;
  if (!reason) return null;
  if (!CARE_REPLIES[reason].showHelplines) return null;

  return (
    <div className="mt-5 border-t-2 border-rule-ink pt-5">
      <h3 className="title-body mb-3">Where to get help now</h3>
      <dl className="border-t border-rule">
        {HELPLINES.map((line) => (
          <div
            key={line.where}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule py-3"
          >
            <dt className="text-sm text-muted">
              {line.where}
              <span className="block text-ink">{line.who}</span>
            </dt>
            <dd className="font-medium">
              {line.href ? (
                <a className="link" href={line.href}>
                  {line.contact}
                </a>
              ) : (
                line.contact
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function HandoffBlock({ state }: { state: GateState }) {
  // The claim lives on the provider, because the flag it sets is part of the
  // state that persists. A ref here would only cover this mount, and the
  // handoff state is restored from sessionStorage on the next page — which
  // meant finishing on /pricing/ and then opening the home page sent the
  // whole disclosure a second time.
  const { markLeadSent } = useGate();
  // Within this mount, a ref; across mounts, the flag on the persisted state.
  // Both are needed: the ref covers an effect running twice in development,
  // the flag covers the handoff being restored from sessionStorage on another
  // page, which used to send the whole disclosure again.
  const sent = useRef(false);
  const lead = buildLead(state);
  const url = buildHandoffUrl(WHATSAPP, lead);
  const prefill = buildPrefill(lead);

  // The copy the practice keeps is posted once, when the conversation is
  // handed over, and never before: that is what makes the consent real.
  useEffect(() => {
    if (sent.current || state.leadSent) return;
    sent.current = true;
    markLeadSent();
    void fetch("/api/gate/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    }).catch(() => {
      // The WhatsApp message carries the whole brief, so a failed copy costs
      // the practice its record, never the enquiry.
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mt-5 border-t-2 border-rule-ink pt-5">
      {state.recommendation ? (
        <dl className="mb-5 border-t border-rule">
          <Row label="The work that fits" value={state.recommendation.name} />
          <Row label="Price" value={state.recommendation.price} mono />
          <Row label="In past work of this kind" value={state.recommendation.timescale} />
        </dl>
      ) : null}

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn w-full sm:w-auto"
        data-gate-focus
        onClick={() => {
          if (typeof window !== "undefined" && typeof window.gtag === "function") {
            window.gtag("event", "gate_handoff", {
              event_category: "Gate",
              event_label: state.recommendation?.slug ?? "none",
            });
          }
        }}
      >
        <WhatsAppMark size={18} />
        Open WhatsApp
      </a>

      <details className="mt-4 border-t border-rule pt-4">
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-muted">
          See exactly what will be sent
        </summary>
        <pre className="mt-3 max-w-full overflow-x-auto whitespace-pre-wrap bg-paper-3 p-4 text-sm text-ink-2">
          {prefill}
        </pre>
      </details>
    </div>
  );
}

function NurtureBlock({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="mt-5 flex flex-wrap gap-4 border-t-2 border-rule-ink pt-5">
      <Link href="/contact/" className="btn btn--quiet" data-gate-focus>
        Use the contact form instead
      </Link>
      <button type="button" className="link" onClick={onRestart}>
        Start again
      </button>
    </div>
  );
}

function Row({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={mono ? "num font-medium text-ink" : "font-medium text-ink"}>
        {value}
      </dd>
    </div>
  );
}
