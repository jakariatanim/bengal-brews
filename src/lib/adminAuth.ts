import crypto from "node:crypto";
import { cookies } from "next/headers";
import { executeSql, queryFirst } from "@/lib/d1Adapter";
import type { AdminRole, AdminUserRow } from "@/lib/types";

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
  viewer: ["overview"],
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

export async function createAdminSession(userId: number): Promise<{
  rawToken: string;
  expiresAt: string;
}> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString();

  await executeSql(
    "INSERT INTO admin_sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)",
    [userId, tokenHash, expiresAt]
  );

  return { rawToken, expiresAt };
}

export async function deleteAdminSession(rawToken: string): Promise<void> {
  const tokenHash = hashSessionToken(rawToken);
  await executeSql("DELETE FROM admin_sessions WHERE token_hash = ?", [
    tokenHash,
  ]);
}

export async function getCurrentAdminUser(): Promise<AdminUserRow | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const nowIso = new Date().toISOString();

  return queryFirst<AdminUserRow>(
    `SELECT u.id, u.name, u.email, u.role, u.is_active, u.created_at
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1
     LIMIT 1`,
    [tokenHash, nowIso]
  );
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const user = await getCurrentAdminUser();
  return user !== null;
}
