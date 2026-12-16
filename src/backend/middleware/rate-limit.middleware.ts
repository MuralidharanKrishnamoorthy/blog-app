import { createHash } from "node:crypto";
import { rateLimitError } from "../constants/errors.ts";

const minute = 60_000;
type Counter = { count: number; resetAt: number };

function perMinute(limit: number) {
  const counters = new Map<string, Counter>();

  return (key: string): Response | null => {
    const now = Date.now();
    const entry = counters.get(key);

    if (!entry || now >= entry.resetAt) {
      const counter = { count: 1, resetAt: now + minute };
      counters.set(key, counter);
      setTimeout(() => {
        if (counters.get(key) === counter) counters.delete(key);
      }, minute).unref();
      return null;
    }

    if (entry.count < limit) {
      entry.count++;
      return null;
    }

    const seconds = Math.ceil((entry.resetAt - now) / 1000);
    return rateLimitError(seconds);
  };
}

const loginByEmail = perMinute(5);
export const limitBlogCreation = perMinute(10);

export function limitLogin(email: string) {
  const key = createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
  return loginByEmail(key);
}
