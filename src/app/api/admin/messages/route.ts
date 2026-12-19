import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "messages")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "all";
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();

  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (status !== "all" && ["unread", "read", "archived"].includes(status)) {
    clauses.push("status = ?");
    params.push(status);
  }
  if (search) {
    clauses.push(
      "(lower(name) LIKE ? OR lower(email) LIKE ? OR lower(subject) LIKE ? OR lower(message) LIKE ?)"
    );
    const pattern = `%${search}%`;
    params.push(pattern, pattern, pattern, pattern);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(
      `SELECT id, name, email, subject, message, status, created_at FROM contact_messages ${where} ORDER BY id DESC`
    )
    .all(...params);

  return NextResponse.json({ ok: true, items: rows });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "messages")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { id?: number; status?: string };
  if (!body.id || !body.status || !["unread", "read", "archived"].includes(body.status)) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const db = getDb();
  db.prepare("UPDATE contact_messages SET status = ? WHERE id = ?").run(
    body.status,
    body.id
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "messages")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const db = getDb();
  db.prepare("DELETE FROM contact_messages WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
