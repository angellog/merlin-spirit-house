import { z } from "zod";

/**
 * The single definition of a contact submission, imported by both the form and
 * the route handler.
 *
 * These two had drifted: the form posted `contactMethod`, `contactValue` and
 * `situation` while the route validated `email` and `message`, so every real
 * submission was rejected with 400 and no enquiry ever arrived. Sharing the
 * schema is what stops that happening again -- a rename now breaks the build
 * instead of silently losing leads.
 */
/**
 * Upper bounds exist because this schema guards a route that sends mail.
 * Without them the body size was entirely the caller's choice, which the
 * gate's own LeadSchema has never allowed. The figures are generous for a
 * person writing honestly and useless to anyone else.
 */
export const contactSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(80, "That name is longer than this form accepts"),
    contactMethod: z.enum(["whatsapp", "email"]),
    contactValue: z
      .string()
      .min(1, "Please provide your contact number or email")
      .max(120, "That is longer than a phone number or an email address"),
    situation: z
      .string()
      .min(10, "Please describe your situation (at least 10 characters)")
      .max(4000, "Please shorten this a little, or send the rest on WhatsApp"),
  })
  // The route puts contactValue in the mail's reply_to when the method is
  // email. The rewrite that introduced this schema dropped the address check
  // the old handler had, so a phone number typed into the email field was
  // accepted here and rejected by the mail provider — the enquiry was lost
  // with a generic failure instead of corrected on the form.
  .superRefine((value, ctx) => {
    if (value.contactMethod !== "email") return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.contactValue)) {
      ctx.addIssue({
        code: "custom",
        path: ["contactValue"],
        message: "That does not look like an email address",
      });
    }
  });

/** Client-side shape: adds the spam honeypot, which is never sent onward. */
export const contactFormSchema = contactSchema.extend({
  honeypot: z.string().max(0),
});

export type ContactSubmission = z.infer<typeof contactSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
