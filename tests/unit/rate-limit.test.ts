import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { clientKey, rateLimit, resetRateLimits } from "../../src/lib/rate-limit";

beforeEach(() => resetRateLimits());

describe("rateLimit", () => {
  it("allows up to the limit inside a window", () => {
    for (let i = 0; i < 3; i += 1) {
      assert.equal(rateLimit("k", 3, 1000, 0).ok, true);
    }
    const blocked = rateLimit("k", 3, 1000, 0);
    assert.equal(blocked.ok, false);
    assert.equal(blocked.retryAfter, 1);
  });

  it("opens a fresh window once the old one passes", () => {
    rateLimit("k", 1, 1000, 0);
    assert.equal(rateLimit("k", 1, 1000, 500).ok, false);
    assert.equal(rateLimit("k", 1, 1000, 1001).ok, true);
  });

  it("counts each key separately", () => {
    assert.equal(rateLimit("a", 1, 1000, 0).ok, true);
    assert.equal(rateLimit("b", 1, 1000, 0).ok, true);
    assert.equal(rateLimit("a", 1, 1000, 0).ok, false);
  });

  it("reports what is left", () => {
    assert.equal(rateLimit("k", 5, 1000, 0).remaining, 4);
    assert.equal(rateLimit("k", 5, 1000, 0).remaining, 3);
  });
});

describe("clientKey", () => {
  it("takes the first hop of x-forwarded-for", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.4, 70.41.3.18" },
    });
    assert.equal(clientKey(request), "203.0.113.4");
  });

  it("falls back to x-real-ip, then to a constant", () => {
    assert.equal(
      clientKey(new Request("https://example.com", { headers: { "x-real-ip": "198.51.100.9" } })),
      "198.51.100.9"
    );
    assert.equal(clientKey(new Request("https://example.com")), "unknown");
  });
});
