const TTL_MS = Number(process.env.SESSION_TTL ?? 3600) * 1000;

export function isExpired(startedAt, now = Date.now()) {
  return now - startedAt > TTL_MS;
}
