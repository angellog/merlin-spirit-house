/**
 * The validator that stands between the model and the visitor.
 *
 * Deliberately in its own module, with no server imports: it is the security
 * boundary of the assistant layer, and a boundary nobody can unit-test is not
 * one. `assist.ts` is the only caller in the app.
 */

/** Words that would turn one acknowledging sentence into a claim. */
const BANNED = [
  /\bguarantee/i,
  /\bpromis/i,
  /\bwill\s+(?:work|return|come\s+back|be\s+(?:fixed|solved|healed|cured))\b/i,
  /\bcure[sd]?\b/i,
  /\bdiagnos/i,
  /\byou\s+are\s+cursed\b/i,
  /\bdefinitely\b/i,
  /\bcertainly\s+(?:can|will)\b/i,
  /\$\s?\d/,
  /\b\d+\s*(?:day|days|week|weeks|month|months)\b/i,
  /\bhurry\b/i,
  /\bbefore\s+it\s+(?:gets|is)\s+worse\b/i,
  /\bact\s+(?:now|fast|quickly)\b/i,
  /\bi\s+am\s+prof\b/i,
];

/**
 * Anything that fails returns an empty string, which the machine reads as
 * "say nothing". Silence is always safe here and filler never is.
 */
export function sanitiseAcknowledgement(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text) return "";
  if (text.length > 160) return "";
  if (text.includes("?")) return "";
  if (text.split(/\s+/).length > 24) return "";
  if (BANNED.some((pattern) => pattern.test(text))) return "";
  return text;
}
