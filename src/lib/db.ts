import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  GALLERY_IMAGES,
  MENU_DRINKS,
  MENU_PASTRIES,
  SITE_INFO,
  TEAM_MEMBERS,
} from "@/content/siteData";

export type AdminRole = "owner" | "admin" | "super_moderator" | "editor";

export interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  is_active: number;
  created_at: string;
}

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "bengal-brews.db");

let dbInstance: DatabaseSync | null = null;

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

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS customer_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL CHECK (category IN ('drink', 'pastry')),
      price INTEGER NOT NULL CHECK (price >= 0),
      description TEXT NOT NULL,
      image TEXT NOT NULL DEFAULT '',
      is_available INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      image TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      src TEXT NOT NULL,
      alt TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS business_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      hours TEXT NOT NULL,
      maps_url TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'super_moderator', 'editor')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
    );
  `);
}

function seedInitialData(db: DatabaseSync) {
  // 1. Menu items (12 items from siteData.ts)
  const menuCount = db
    .prepare("SELECT COUNT(*) as count FROM menu_items")
    .get() as { count: number };
  if (menuCount.count === 0) {
    const insertMenu = db.prepare(
      "INSERT INTO menu_items (name, category, price, description, image) VALUES (?, ?, ?, ?, ?)"
    );
    for (const item of MENU_DRINKS) {
      insertMenu.run(item.name, "drink", item.price, item.description, item.image);
    }
    for (const item of MENU_PASTRIES) {
      insertMenu.run(item.name, "pastry", item.price, item.description, item.image);
    }
  }

  // 2. Team members (3 members from siteData.ts)
  const teamCount = db
    .prepare("SELECT COUNT(*) as count FROM team_members")
    .get() as { count: number };
  if (teamCount.count === 0) {
    const insertTeam = db.prepare(
      "INSERT INTO team_members (name, role, image, bio) VALUES (?, ?, ?, ?)"
    );
    for (const member of TEAM_MEMBERS) {
      insertTeam.run(member.name, member.role, member.image, member.bio);
    }
  }

  // 3. Gallery items (6 items from siteData.ts)
  const galleryCount = db
    .prepare("SELECT COUNT(*) as count FROM gallery_items")
    .get() as { count: number };
  if (galleryCount.count === 0) {
    const insertGallery = db.prepare(
      "INSERT INTO gallery_items (src, alt) VALUES (?, ?)"
    );
    for (const img of GALLERY_IMAGES) {
      insertGallery.run(img.src, img.alt);
    }
  }

  // 4. Business settings
  const settingsRow = db
    .prepare("SELECT id FROM business_settings WHERE id = 1")
    .get() as { id: number } | undefined;
  if (!settingsRow) {
    db.prepare(
      `INSERT INTO business_settings (id, name, tagline, address, phone, email, hours, maps_url)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      SITE_INFO.name,
      SITE_INFO.tagline,
      SITE_INFO.address,
      SITE_INFO.phone,
      SITE_INFO.email,
      SITE_INFO.hours,
      SITE_INFO.mapsUrl
    );
  }

  // 5. Admin users (owner + sample role users)
  const userCount = db
    .prepare("SELECT COUNT(*) as count FROM admin_users")
    .get() as { count: number };
  if (userCount.count === 0) {
    const ownerPassword =
      process.env.ADMIN_PASSWORD ?? "bengalbrews-admin-local";
    const insertUser = db.prepare(
      "INSERT INTO admin_users (name, email, password_hash, role) VALUES (?, ?, ?, ?)"
    );
    insertUser.run(
      "Bengal Brews Owner",
      "owner@bengalbrews.com",
      hashPassword(ownerPassword),
      "owner"
    );
    insertUser.run(
      "Café Admin",
      "admin@bengalbrews.com",
      hashPassword("admin1234"),
      "admin"
    );
    insertUser.run(
      "Super Moderator",
      "mod@bengalbrews.com",
      hashPassword("mod1234"),
      "super_moderator"
    );
    insertUser.run(
      "Content Editor",
      "editor@bengalbrews.com",
      hashPassword("editor1234"),
      "editor"
    );
  }

  // 6. Sample customer reviews for immediate dashboard testing
  const reviewCount = db
    .prepare("SELECT COUNT(*) as count FROM customer_reviews")
    .get() as { count: number };
  if (reviewCount.count === 0) {
    const insertReview = db.prepare(
      "INSERT INTO customer_reviews (author_name, rating, comment, status) VALUES (?, ?, ?, ?)"
    );
    insertReview.run(
      "Nusrat Jahan",
      5,
      "Best cappuccino in Uttara! Cozy ambiance and super friendly baristas.",
      "approved"
    );
    insertReview.run(
      "Rafiqul Islam",
      4,
      "Fresh croissants and rich espresso. Would love more seating on weekends.",
      "pending"
    );
  }
}

export function getDb(): DatabaseSync {
  if (!dbInstance) {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    dbInstance = new DatabaseSync(DB_PATH);
    initSchema(dbInstance);
    seedInitialData(dbInstance);
  }
  return dbInstance;
}
