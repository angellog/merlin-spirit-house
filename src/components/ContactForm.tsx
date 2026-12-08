"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/contact-schema";
import GateTrigger from "@/components/gate/GateTrigger";

type SubmitState = "idle" | "success" | "unavailable" | "error";

/**
 * The slower way in, for people who would rather write than be asked.
 *
 * The wiring is unchanged: the same schema, the same endpoint, the same
 * honest handling of a server with no mail configured. Only the surface is
 * new, and the fallback now opens the gate instead of handing out the
 * WhatsApp number cold.
 */
export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { contactMethod: "whatsapp" },
  });

  // react-hook-form's isSubmitSuccessful only means the submit handler
  // resolved, not that the server accepted anything. Success is tracked from
  // the actual response instead.
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const clientTitle = process.env.NEXT_PUBLIC_CLIENT_TITLE || "The practitioner";

  const onSubmit = async (data: ContactFormData) => {
    const { honeypot, ...payload } = data;
    if (honeypot) return;

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSubmitState("success");
        reset();
        return;
      }

      // 503 means mail is not configured on the server. The enquirer is sent
      // to the conversation rather than told to try again on a form that
      // cannot work yet.
      setSubmitState(res.status === 503 ? "unavailable" : "error");
    } catch {
      setSubmitState("error");
    }
  };

  if (submitState === "success") {
    return (
      <div className="border-t-2 border-rule-ink pt-6">
        <h3 className="mb-3">It arrived</h3>
        <p className="mb-6 max-w-[48ch] text-ink-2">
          {clientTitle} reads these himself. Replies usually come within a few
          hours, and always from the same person.
        </p>
        <button
          type="button"
          className="link"
          onClick={() => {
            setSubmitState("idle");
            reset();
          }}
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mb-6">
        <label htmlFor="contact-name" className="mb-2 block font-medium">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="given-name"
          aria-invalid={errors.name ? true : undefined}
          {...register("name")}
        />
        <span className="field-note" data-state={errors.name ? "error" : undefined}>
          {errors.name?.message ?? "A first name is enough."}
        </span>
      </div>

      <fieldset className="mb-6">
        <legend className="mb-2 font-medium">How should he reply?</legend>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="whatsapp"
              className="h-5 w-5 min-h-0 w-auto"
              {...register("contactMethod")}
            />
            WhatsApp
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="email"
              className="h-5 w-5 min-h-0 w-auto"
              {...register("contactMethod")}
            />
            Email
          </label>
        </div>
      </fieldset>

      <div className="mb-6">
        <label htmlFor="contact-value" className="mb-2 block font-medium">
          Where to reach you
        </label>
        <input
          id="contact-value"
          type="text"
          autoComplete="tel"
          inputMode="text"
          aria-invalid={errors.contactValue ? true : undefined}
          {...register("contactValue")}
        />
        <span
          className="field-note"
          data-state={errors.contactValue ? "error" : undefined}
        >
          {errors.contactValue?.message ??
            "A number with its country code, or an email address."}
        </span>
      </div>

      <div className="mb-6">
        <label htmlFor="contact-situation" className="mb-2 block font-medium">
          What has been happening
        </label>
        <textarea
          id="contact-situation"
          rows={7}
          aria-invalid={errors.situation ? true : undefined}
          placeholder="Take as long as you like. He reads these himself."
          {...register("situation")}
        />
        <span
          className="field-note"
          data-state={errors.situation ? "error" : undefined}
        >
          {errors.situation?.message ??
            "Nothing you write here is shared with anyone else."}
        </span>
      </div>

      {/* Spam trap. Never shown, never sent onward. */}
      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="contact-honeypot">Leave this empty</label>
        <input
          id="contact-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <button type="submit" className="btn" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Send it"}
      </button>

      {submitState === "unavailable" ? (
        <div className="mt-6 border-l-2 border-accent bg-care px-4 py-4">
          <p className="mb-3 max-w-[48ch]">
            Email is not set up on this server yet, so this did not send. The
            conversation reaches him directly.
          </p>
          <GateTrigger source="contact" className="btn">
            Start a conversation instead
          </GateTrigger>
        </div>
      ) : null}

      {submitState === "error" ? (
        <div className="mt-6 border-l-2 border-error bg-care px-4 py-4">
          <p className="mb-3 max-w-[48ch]">
            That did not send, and it was not anything you did. Try again, or
            reach him through the conversation.
          </p>
          <GateTrigger source="contact" className="btn">
            Start a conversation instead
          </GateTrigger>
        </div>
      ) : null}
    </form>
  );
}
