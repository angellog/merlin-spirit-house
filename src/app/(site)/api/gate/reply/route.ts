import { NextResponse } from "next/server";
import { z } from "zod";
import { assist, assistConfigured } from "@/lib/gate/assist";
import { STEP_ORDER } from "@/lib/gate/script";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/**
 * The gate's one optional call.
 *
 * Returns an acknowledgement, safeguarding flags and a service hint. A visitor
 * never waits on it: the client sends this and the next scripted question at
 * the same time, and uses whatever has arrived (`GateConversation.tsx`).
 *
 * Nothing is stored here. The answers in the request body are held only for
 * the length of the call, and the error path logs no part of them.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  stepId: z.enum(STEP_ORDER as [string, ...string[]]),
  question: z.string().min(1).max(400),
  answer: z.string().min(1).max(4000),
  priorAnswers: z
    .array(
      z.object({
        question: z.string().max(400),
        answer: z.string().max(4000),
      })
    )
    .max(8)
    .default([]),
});

// Eight answers to the five questions, plus slack for a re-ask, per minute.
const LIMIT = 12;
const WINDOW_MS = 60_000;

export async function POST(request: Request) {
  if (!assistConfigured()) {
    // Not an error: this is the normal state of a deployment that has not
    // configured a key, and the conversation runs scripted.
    return NextResponse.json({ assist: {} }, { status: 200 });
  }

  const limit = rateLimit(`gate-reply:${clientKey(request)}`, LIMIT, WINDOW_MS);
  if (!limit.ok) {
    return NextResponse.json(
      { assist: {} },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ assist: {} }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ assist: {} }, { status: 400 });
  }

  const result = await assist({
    stepId: parsed.data.stepId as never,
    question: parsed.data.question,
    answer: parsed.data.answer,
    priorAnswers: parsed.data.priorAnswers,
  });

  return NextResponse.json({ assist: result }, { status: 200 });
}
