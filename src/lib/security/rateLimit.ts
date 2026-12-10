/**
 * In-memory sliding window rate limiter for public API protection.
 */

interface RateRecord {
  timestamps: number[];
}

const store = new Map<string, RateRecord>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;

  // Prevent unbounded memory growth under distributed flood attacks
  if (store.size > 5000) {
    for (const [k, record] of store.entries()) {
      const fresh = record.timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        store.delete(k);
      } else {
        store.set(k, { timestamps: fresh });
      }
    }
  }

  const existing = store.get(key) || { timestamps: [] };
  const validTimestamps = existing.timestamps.filter((t) => t > windowStart);

  if (validTimestamps.length >= maxRequests) {
    const oldest = validTimestamps[0];
    const retryAfterSeconds = Math.ceil((oldest + windowMs - now) / 1000);
    store.set(key, { timestamps: validTimestamps });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, retryAfterSeconds),
    };
  }

  validTimestamps.push(now);
  store.set(key, { timestamps: validTimestamps });

  return {
    allowed: true,
    remaining: maxRequests - validTimestamps.length,
    retryAfterSeconds: 0,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown-client';
}
