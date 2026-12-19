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
    .prepare("SELECT id, name, role, image, bio, created_at FROM team_members ORDER BY id ASC")
    .all();
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    name?: string;
    role?: string;
    image?: string;
    bio?: string;
  };
  const name = body.name?.trim() ?? "";
  const role = body.role?.trim() ?? "";
  const image = body.image?.trim() ?? "";
  const bio = body.bio?.trim() ?? "";

  if (!name || !role || !bio) {
    return NextResponse.json({ ok: false, error: "Name, role, and bio are required." }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare("INSERT INTO team_members (name, role, image, bio) VALUES (?, ?, ?, ?)")
    .run(name, role, image, bio);
  return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "team_gallery")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    id?: number;
    name?: string;
    role?: string;
    image?: string;
    bio?: string;
  };
  if (!body.id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const name = body.name?.trim() ?? "";
  const role = body.role?.trim() ?? "";
  const image = body.image?.trim() ?? "";
  const bio = body.bio?.trim() ?? "";

  if (!name || !role || !bio) {
    return NextResponse.json({ ok: false, error: "Name, role, and bio are required." }, { status: 400 });
  }

  const db = getDb();
  db.prepare("UPDATE team_members SET name = ?, role = ?, image = ?, bio = ? WHERE id = ?").run(
    name,
    role,
    image,
    bio,
    body.id
  );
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
  db.prepare("DELETE FROM team_members WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
