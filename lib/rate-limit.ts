// Best-effort, per-instance cooldown for the quote form.
// Serverless instances don't share memory, so this slows down casual spam;
// it is not a hard guarantee.
const cooldownMs = 60 * 1000;
const maxEntries = 5000;
const ipCache = new Map<string, number>();

function prune(now: number) {
  for (const [ip, last] of ipCache) {
    if (now - last >= cooldownMs) ipCache.delete(ip);
  }
}

/** Checks whether this IP may submit now. Does not record anything. */
export function checkRateLimit(ip: string) {
  const now = Date.now();
  const last = ipCache.get(ip);
  if (last && now - last < cooldownMs) {
    return { allowed: false, retryAfter: Math.ceil((cooldownMs - (now - last)) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

/** Records a successful submission, starting this IP's cooldown. */
export function recordSubmission(ip: string) {
  const now = Date.now();
  if (ipCache.size >= maxEntries) prune(now);
  ipCache.set(ip, now);
}
