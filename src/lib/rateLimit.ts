// Простой лимит в памяти процесса: подходит для одного инстанса.
// При нескольких инстансах — заменить на общее хранилище.
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()): boolean {
  const fresh = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (fresh.length >= limit) { hits.set(key, fresh); return false; }
  fresh.push(now); hits.set(key, fresh);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return true;
}
