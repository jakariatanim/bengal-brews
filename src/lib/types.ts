import crypto from "node:crypto";

export type AdminRole =
  | "owner"
  | "admin"
  | "super_moderator"
  | "editor"
  | "viewer";

export interface CustomerReviewRow {
  id: number;
  author_name: string;
  author_image: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  is_demo: number;
  show_on_home: number;
  created_at: string;
}

export interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  is_active: number;
  created_at: string;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuffer = Buffer.from(keyHex, "hex");
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}
