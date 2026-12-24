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
  // This test used to assert the first hop, which is the entry the caller
  // writes: it encoded the bug rather than the requirement.
  it("takes the hop the proxy added, which is the last one", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.4, 70.41.3.18" },
    });
    assert.equal(clientKey(request), "70.41.3.18");
  });

  it("falls back to x-real-ip, then to a constant", () => {
    assert.equal(
      clientKey(new Request("https://example.com", { headers: { "x-real-ip": "198.51.100.9" } })),
      "198.51.100.9"
    );
    assert.equal(clientKey(new Request("https://example.com")), "unknown");
  });
});

describe("clientKey cannot be chosen by the caller", () => {
  const req = (headers: Record<string, string>) =>
    new Request("https://example.com/", { headers });

  it("reads the address the proxy appended, not the one the client sent", () => {
    // Apache appends what it saw; the caller's own value stays on the left.
    const key = clientKey(req({ "x-forwarded-for": "1.1.1.1, 203.0.113.9" }));
    assert.equal(key, "203.0.113.9");
  });

  it("gives one attacker one bucket however they rotate the header", () => {
    const keys = new Set<string>();
    for (let i = 0; i < 50; i++) {
      keys.add(clientKey(req({ "x-forwarded-for": `10.0.0.${i}, 203.0.113.9` })));
    }
    assert.equal(keys.size, 1, "rotating the client-sent entry created new buckets");
  });

  it("still separates two genuinely different callers", () => {
    assert.notEqual(
      clientKey(req({ "x-forwarded-for": "203.0.113.1" })),
      clientKey(req({ "x-forwarded-for": "203.0.113.2" })),
    );
  });

  it("steps further left when more proxies are trusted", () => {
    process.env.TRUSTED_PROXY_HOPS = "2";
    try {
      assert.equal(
        clientKey(req({ "x-forwarded-for": "1.1.1.1, 203.0.113.9, 10.0.0.1" })),
        "203.0.113.9",
      );
    } finally {
      delete process.env.TRUSTED_PROXY_HOPS;
    }
  });

  it("never returns an empty key from a malformed header", () => {
    for (const header of [",", " , , ", ""]) {
      const key = clientKey(req({ "x-forwarded-for": header }));
      assert.ok(key.length > 0, `empty key for ${JSON.stringify(header)}`);
    }
  });

  it("falls back to x-real-ip, then to a constant", () => {
    assert.equal(clientKey(req({ "x-real-ip": "203.0.113.5" })), "203.0.113.5");
    assert.equal(clientKey(req({})), "unknown");
  });
});
