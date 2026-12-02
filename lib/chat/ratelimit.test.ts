import { describe, expect, it } from "vitest";
import { getClientKey, InMemoryRateLimiter } from "./ratelimit";

describe("InMemoryRateLimiter", () => {
  it("bloquea al superar el límite y vuelve a permitir al pasar la ventana", async () => {
    let now = 1_000_000;
    const limiter = new InMemoryRateLimiter(2, 60_000, () => now);

    expect((await limiter.check("ip")).allowed).toBe(true);
    expect((await limiter.check("ip")).allowed).toBe(true);
    const blocked = await limiter.check("ip");
    expect(blocked).toEqual({ allowed: false, retryAfterSeconds: 60 });

    now += 61_000;
    expect((await limiter.check("ip")).allowed).toBe(true);
  });

  it("cuenta cada cliente por separado", async () => {
    const limiter = new InMemoryRateLimiter(1, 60_000);
    expect((await limiter.check("a")).allowed).toBe(true);
    expect((await limiter.check("b")).allowed).toBe(true);
    expect((await limiter.check("a")).allowed).toBe(false);
  });
});

describe("getClientKey", () => {
  it("usa la primera IP de x-forwarded-for", () => {
    const req = new Request("http://x", { headers: { "x-forwarded-for": "1.2.3.4, 10.0.0.1" } });
    expect(getClientKey(req)).toBe("1.2.3.4");
  });

  it("cae en 'anonymous' sin cabeceras", () => {
    expect(getClientKey(new Request("http://x"))).toBe("anonymous");
  });
});
