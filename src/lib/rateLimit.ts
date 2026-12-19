import crypto from "node:crypto";
import { executeSql, queryFirst } from "@/lib/d1Adapter";

export function getClientIpHash(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  const xff = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const rawIp = cfIp || xff || "unknown";
  return crypto.createHash("sha256").update(rawIp).digest("hex").slice(0, 32);
}

/**
 * Simple D1/SQLite sliding-window rate limiter.
 * Returns `{ allowed: true }` if under limit, or `{ allowed: false }` if exceeded.
 */
export async function checkRateLimit(
  request: Request,
  scope: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): Promise<{ allowed: boolean }> {
  try {
    const ipHash = getClientIpHash(request);
    const key = `${scope}:${ipHash}`;
    const now = Date.now();

    const row = await queryFirst<{ count: number; window_start: number }>(
      "SELECT count, window_start FROM rate_limits WHERE key = ?",
      [key]
    );

    if (!row || now - Number(row.window_start) > windowMs) {
      await executeSql(
        `INSERT INTO rate_limits (key, count, window_start)
         VALUES (?, 1, ?)
         ON CONFLICT(key) DO UPDATE SET count = 1, window_start = excluded.window_start`,
        [key, now]
      );
      return { allowed: true };
    }

    if (Number(row.count) >= maxRequests) {
      return { allowed: false };
    }

    await executeSql("UPDATE rate_limits SET count = count + 1 WHERE key = ?", [
      key,
    ]);
    return { allowed: true };
  } catch (err) {
    // Fail open if rate_limits table is temporarily unavailable
    console.error("[checkRateLimit] Error:", err);
    return { allowed: true };
  }
}
