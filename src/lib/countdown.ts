const DAY = 86_400_000;
export const OFFER_DAYS = 2;

/** Keeps a visitor's running deadline; starts a new two-day one when there is none or it has passed. */
export function resolveDeadline(stored: string | null, now: number) {
  const saved = Number(stored);
  return saved > now && saved <= now + OFFER_DAYS * DAY ? saved : now + OFFER_DAYS * DAY;
}

export function splitDuration(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  };
}
