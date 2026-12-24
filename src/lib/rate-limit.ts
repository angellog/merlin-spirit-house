/**
 * A fixed-window rate limiter held in process memory.
 *
 * The site is deployed as a single Node process on cPanel (see
 * `CPANEL-LAUNCH.md`), so one in-memory map is the whole picture. Behind
 * several instances each would keep its own count and the effective limit
 * would multiply; `docs/the-gate.md` says so, and names the swap (a shared
 * store) if the deployment ever grows.
 *
 * It exists because both gate endpoints cost money when abused: one calls a
 * model, the other sends mail.
 */
interface Window {
  count: number;
  resetAt: number;
}

const windows = new Map<string, Window>();

/** Stops the map growing without bound on a long-lived process. */
function sweep(now: number): void {
  if (windows.size < 500) return;
  for (const [key, window] of windows) {
    if (window.resetAt <= now) windows.delete(key);
  }
}

export interface RateLimitResult {
  ok: boolean;
  /** Seconds until the window resets, for Retry-After. */
  retryAfter: number;
  remaining: number;
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now: number = Date.now()
): RateLimitResult {
  sweep(now);
  const existing = windows.get(key);

  if (!existing || existing.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0, remaining: limit - 1 };
  }

  existing.count += 1;
  const retryAfter = Math.ceil((existing.resetAt - now) / 1000);
  if (existing.count > limit) {
    return { ok: false, retryAfter, remaining: 0 };
  }
  return { ok: true, retryAfter, remaining: limit - existing.count };
}

/**
 * The caller's address, as far as it can be known behind a proxy. Used only
 * as a rate-limit key and never stored or sent anywhere: an IP address is
 * personal data under the GDPR, and the practice has no reason to keep one.
 */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    // Read from the RIGHT. A proxy appends the address it saw to whatever the
    // client already sent, so the leftmost entry is written by the caller:
    // taking it let anyone rotate `X-Forwarded-For` and land in a fresh
    // bucket on every request, which defeated the limiter entirely — on an
    // endpoint that costs money per call.
    //
    // The last entry is the one this app's own proxy added. TRUSTED_PROXY_HOPS
    // says how many proxies sit in front (cPanel/Passenger behind Apache is
    // one, the default); each extra hop steps one further left.
    const chain = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS ?? 1) || 1);
    const index = chain.length - hops;
    const candidate = chain[index >= 0 ? index : 0];
    if (candidate) return candidate;
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Visible for tests. */
export function resetRateLimits(): void {
  windows.clear();
}
