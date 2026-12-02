import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const RATE_LIMIT = { requests: 10, windowSeconds: 60 } as const;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string): Promise<RateLimitResult>;
}

/**
 * Límite de ventana deslizante en memoria. Es un respaldo cuando no hay Redis configurado:
 * en serverless cada instancia tiene su propio contador, así que es una protección parcial.
 */
export class InMemoryRateLimiter implements RateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly limit: number = RATE_LIMIT.requests,
    private readonly windowMs: number = RATE_LIMIT.windowSeconds * 1000,
    private readonly now: () => number = Date.now,
  ) {}

  async check(key: string): Promise<RateLimitResult> {
    const now = this.now();
    const recent = (this.hits.get(key) ?? []).filter((time) => now - time < this.windowMs);

    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((recent[0] + this.windowMs - now) / 1000)) };
    }

    recent.push(now);
    this.hits.set(key, recent);
    this.evictStale(now);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  private evictStale(now: number): void {
    if (this.hits.size < 500) return;
    for (const [key, times] of this.hits) {
      if (times.every((time) => now - time >= this.windowMs)) this.hits.delete(key);
    }
  }
}

class UpstashRateLimiter implements RateLimiter {
  private readonly limiter: Ratelimit;

  constructor(redis: Redis) {
    this.limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(RATE_LIMIT.requests, `${RATE_LIMIT.windowSeconds} s`),
      prefix: "portfolio-chat",
    });
  }

  async check(key: string): Promise<RateLimitResult> {
    try {
      const { success, reset } = await this.limiter.limit(key);
      return { allowed: success, retryAfterSeconds: success ? 0 : Math.max(1, Math.ceil((reset - Date.now()) / 1000)) };
    } catch (error) {
      // Si Redis falla, el chat sigue funcionando (el límite es una protección, no una dependencia).
      console.error("[chat] Falló el rate limit de Upstash, se permite la solicitud:", error);
      return { allowed: true, retryAfterSeconds: 0 };
    }
  }
}

let cached: RateLimiter | undefined;

/** Usa Upstash Redis si hay credenciales (límite global); si no, el respaldo en memoria. */
export function getRateLimiter(env: Record<string, string | undefined> = process.env): RateLimiter {
  if (cached) return cached;

  const url = env.UPSTASH_REDIS_REST_URL?.trim();
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  cached = url && token ? new UpstashRateLimiter(new Redis({ url, token })) : new InMemoryRateLimiter();
  return cached;
}

/** Identifica al cliente por IP (Vercel completa x-forwarded-for). */
export function getClientKey(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip")?.trim() || "anonymous";
}
