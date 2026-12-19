import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb, type AdminRole, type AdminUserRow } from "@/lib/db";

export const ADMIN_COOKIE_NAME = "bb_admin_session";

export type AdminPermission =
  | "overview"
  | "messages"
  | "reviews"
  | "menu"
  | "team_gallery"
  | "settings"
  | "users";

const ROLE_PERMISSIONS: Record<AdminRole, AdminPermission[]> = {
  owner: [
    "overview",
    "messages",
    "reviews",
    "menu",
    "team_gallery",
    "settings",
    "users",
  ],
  admin: ["overview", "messages", "reviews", "menu", "team_gallery", "settings"],
  super_moderator: ["overview", "messages", "reviews"],
  editor: ["overview", "menu", "team_gallery"],
};

export function hasPermission(
  role: AdminRole,
  permission: AdminPermission
): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export function createAdminSession(userId: number): {
  rawToken: string;
  expiresAt: string;
} {
  const db = getDb();
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString();

  db.prepare(
    "INSERT INTO admin_sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)"
  ).run(userId, tokenHash, expiresAt);

  return { rawToken, expiresAt };
}

export function deleteAdminSession(rawToken: string): void {
  const db = getDb();
  const tokenHash = hashSessionToken(rawToken);
  db.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").run(tokenHash);
}

export async function getCurrentAdminUser(): Promise<AdminUserRow | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const db = getDb();
  const tokenHash = hashSessionToken(rawToken);
  const nowIso = new Date().toISOString();

  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.is_active, u.created_at
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1
       LIMIT 1`
    )
    .get(tokenHash, nowIso) as AdminUserRow | undefined;

  return row ? { ...row } : null;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const user = await getCurrentAdminUser();
  return user !== null;
}
