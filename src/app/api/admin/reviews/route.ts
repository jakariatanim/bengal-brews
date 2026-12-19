import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "reviews")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "pending";
  const db = getDb();

  const rows = ["pending", "approved", "rejected"].includes(status)
    ? db
        .prepare(
          "SELECT id, author_name, rating, comment, status, created_at FROM customer_reviews WHERE status = ? ORDER BY id DESC"
        )
        .all(status)
    : db
        .prepare(
          "SELECT id, author_name, rating, comment, status, created_at FROM customer_reviews ORDER BY id DESC"
        )
        .all();

  return NextResponse.json({ ok: true, items: rows });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "reviews")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as { id?: number; status?: string };
  if (!body.id || !body.status || !["pending", "approved", "rejected"].includes(body.status)) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  const db = getDb();
  db.prepare("UPDATE customer_reviews SET status = ? WHERE id = ?").run(
    body.status,
    body.id
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "reviews")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const db = getDb();
  db.prepare("DELETE FROM customer_reviews WHERE id = ?").run(id);
  return NextResponse.json({ ok: true });
}
