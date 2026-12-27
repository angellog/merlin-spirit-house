/**
 * A typed view over `content/knowledge/knowledge.json`.
 *
 * That file is the business's own source of truth for what may be said about
 * services, prices, timescales and limits, and `content/knowledge/README.md`
 * requires it to be updated in the same commit as the website. Reading it here
 * rather than restating its facts means the gate cannot drift from what an
 * operator on WhatsApp is told to say.
 */
import raw from "../../../content/knowledge/knowledge.json";
import type { ServiceSlug } from "./types";

interface RawService {
  name: string;
  path: string;
  prefill_marker: string;
  suits: string[];
  boundary_flags: string[];
}

interface RawTier {
  name: string;
  price: string;
  exact: boolean;
  floor?: number;
  featured?: boolean;
}

interface RawKnowledge {
  business: {
    name: string;
    practitioner: string;
    role: string;
    based: string;
    serves: string[];
    availability: string;
    primary_channels: string[];
  };
  hard_rules: string[];
  escalate_stop_selling: { signal: string; action: string }[];
  pricing: { currency: string; lead_with: string; tiers: RawTier[]; notes: string[] };
  services: RawService[];
  timescales_as_ranges_only: Record<string, string>;
  qualifying_questions: string[];
  objection_answers: Record<string, string>;
  funnel: { stages: string[]; never_send: string[] };
}

const knowledge = raw as unknown as RawKnowledge;

export const business = knowledge.business;
export const hardRules = knowledge.hard_rules;
export const escalations = knowledge.escalate_stop_selling;
export const pricing = knowledge.pricing;
export const objectionAnswers = knowledge.objection_answers;
export const funnel = knowledge.funnel;
export const qualifyingQuestions = knowledge.qualifying_questions;

export interface Service {
  slug: ServiceSlug;
  name: string;
  path: string;
  prefillMarker: string;
  suits: string[];
  boundaryFlags: string[];
  /** The timescale key this service quotes from, as a range, never a date. */
  timescale: string;
  /** The tier a first piece of work usually starts at. */
  priceFrom: string;
}

/** `/love-spells/` to `love-spells`. */
function slugOf(path: string): ServiceSlug {
  return path.replace(/^\/|\/$/g, "") as ServiceSlug;
}

const BASIC = knowledge.pricing.tiers.find((t) => t.name === "Basic Ritual");
const FULL = knowledge.pricing.tiers.find((t) => t.name === "Full Spiritual Work");

/**
 * Which tier and which timescale each service quotes from. `01-services.md`
 * groups curse, voodoo and traditional healing as the complex work ("full
 * spiritual work... commonly several weeks, sometimes staged"), and the rest
 * as single-focus work.
 */
const DEPTH: Record<ServiceSlug, "basic" | "full"> = {
  "love-spells": "basic",
  "binding-spells": "basic",
  "money-spells": "basic",
  "protection-spells": "basic",
  "spirit-blessings": "basic",
  "curse-removal": "full",
  "traditional-healing": "full",
  "voodoo-spells": "full",
};

export const services: Service[] = knowledge.services.map((s) => {
  const slug = slugOf(s.path);
  const depth = DEPTH[slug] ?? "basic";
  return {
    slug,
    name: s.name,
    path: s.path,
    prefillMarker: s.prefill_marker,
    suits: s.suits,
    boundaryFlags: s.boundary_flags,
    timescale:
      depth === "full"
        ? knowledge.timescales_as_ranges_only.full_spiritual_work
        : knowledge.timescales_as_ranges_only.basic_ritual,
    priceFrom: depth === "full" ? (FULL?.price ?? "") : (BASIC?.price ?? ""),
  };
});

const BY_SLUG = new Map(services.map((s) => [s.slug, s]));

export function serviceBySlug(slug?: string | null): Service | undefined {
  return slug ? BY_SLUG.get(slug as ServiceSlug) : undefined;
}

/** The free tier, which every first reply leads with. */
export const freeTier =
  knowledge.pricing.tiers.find((t) => t.price.toLowerCase() === "free") ?? null;

export const consultationTimescale =
  knowledge.timescales_as_ranges_only.readings_and_consultations;

export const isServiceSlug = (value: string): value is ServiceSlug =>
  BY_SLUG.has(value as ServiceSlug);
