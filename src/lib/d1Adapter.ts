import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { CustomerReviewRow } from "@/lib/types";

export interface D1LikeDatabase {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<{ meta?: { last_row_id?: number } }>;
      all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
      first<T = Record<string, unknown>>(): Promise<T | null>;
    };
  };
}

/**
 * Returns the Cloudflare D1 binding (`env.DB`) when running on Cloudflare Workers
 * (production/staging via OpenNext), or `null` during local `next dev` so all local
 * routes share the same `data/bengal-brews.db` SQLite file consistently.
 */
export async function getCloudflareD1(): Promise<D1LikeDatabase | null> {
  if (process.env.NODE_ENV === "development") {
    return null;
  }
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as { DB?: D1LikeDatabase } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function queryAll<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const d1 = await getCloudflareD1();
  if (d1) {
    const stmt = d1.prepare(sql).bind(...params);
    const res = await stmt.all<T>();
    return (res.results ?? []).map((row) => ({ ...(row as object) }) as T);
  }
  const { getDb } = await import("@/lib/db");
  const db = getDb();
  const rows = db.prepare(sql).all(...(params as string[])) as T[];
  return rows.map((row) => ({ ...(row as object) }) as T);
}

export async function queryFirst<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<T | null> {
  const d1 = await getCloudflareD1();
  if (d1) {
    const stmt = d1.prepare(sql).bind(...params);
    const row = await stmt.first<T>();
    return row ? ({ ...(row as object) } as T) : null;
  }
  const { getDb } = await import("@/lib/db");
  const db = getDb();
  const row = db.prepare(sql).get(...(params as string[])) as T | undefined;
  return row ? ({ ...(row as object) } as T) : null;
}

export async function executeSql(
  sql: string,
  params: unknown[] = []
): Promise<{ lastInsertId: number }> {
  const d1 = await getCloudflareD1();
  if (d1) {
    const stmt = d1.prepare(sql).bind(...params);
    const res = await stmt.run();
    return { lastInsertId: Number(res.meta?.last_row_id ?? 0) };
  }
  const { getDb } = await import("@/lib/db");
  const db = getDb();
  const res = db.prepare(sql).run(...(params as string[]));
  return { lastInsertId: Number(res.lastInsertRowid) };
}

export async function getApprovedReviewsAsync(): Promise<CustomerReviewRow[]> {
  try {
    return await queryAll<CustomerReviewRow>(
      "SELECT id, author_name, author_image, rating, comment, status, is_demo, show_on_home, created_at FROM customer_reviews WHERE status = 'approved' ORDER BY rating DESC, id ASC"
    );
  } catch (err) {
    console.error("[getApprovedReviewsAsync] Error:", err);
    return [];
  }
}

export async function getHomeReviewsAsync(): Promise<CustomerReviewRow[]> {
  try {
    return await queryAll<CustomerReviewRow>(
      "SELECT id, author_name, author_image, rating, comment, status, is_demo, show_on_home, created_at FROM customer_reviews WHERE status = 'approved' AND show_on_home = 1 ORDER BY rating DESC, id ASC"
    );
  } catch (err) {
    console.error("[getHomeReviewsAsync] Error:", err);
    return [];
  }
}
