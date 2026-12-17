const hits = new Map<string, number[]>();

/** Returns true when the caller is still under the limit. In-memory, so each server instance counts separately. */
export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((at) => now - at < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    for (const [bucket, times] of hits) {
      const fresh = times.filter((at) => now - at < windowMs);
      if (fresh.length) hits.set(bucket, fresh);
      else hits.delete(bucket);
    }
  }
  return true;
}

export function clientKey(request: Request, route: string): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ip = forwarded || request.headers.get('x-real-ip') || 'unknown';
  return `${route}:${ip}`;
}
