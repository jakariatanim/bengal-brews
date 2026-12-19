import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const db = getDb();
  const items = db
    .prepare("SELECT id, src, alt, created_at FROM gallery_items ORDER BY id ASC")
    .all();
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { src?: string; alt?: string };
  const src = body.src?.trim() ?? "";
  const alt = body.alt?.trim() ?? "";

  if (!src || !alt) {
    return NextResponse.json({ ok: false, error: "Image URL and alt text are required." }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare("INSERT INTO gallery_items (src, alt) VALUES (?, ?)")
    .run(src, alt);
  return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { id?: number; src?: string; alt?: string };
  if (!body.id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  const src = body.src?.trim() ?? "";
  const alt = body.alt?.trim() ?? "";

  if (!src || !alt) {
    return NextResponse.json({ ok: false, error: "Image URL and alt text are required." }, { status: 400 });
  }

  const db = getDb();
  db.prepare("UPDATE gallery_items SET src = ?, alt = ? WHERE id = ?").run(src, alt, body.id);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const db = getDb();
  db.prepare("DELETE FROM gallery_items WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
