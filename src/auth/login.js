const TTL = process.env.SESSION_TTL ?? 3600;

export function isExpired(startedAt, now = Date.now()) {
  return now - startedAt > TTL;
}
