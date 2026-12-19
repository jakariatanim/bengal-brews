import { NextResponse } from "next/server";
import { executeSql, queryAll } from "@/lib/d1Adapter";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "reviews")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "pending";

  const items = ["pending", "approved", "rejected"].includes(status)
    ? await queryAll(
        "SELECT id, author_name, author_image, rating, comment, status, show_on_home, created_at FROM customer_reviews WHERE status = ? ORDER BY id DESC",
        [status]
      )
    : await queryAll(
        "SELECT id, author_name, author_image, rating, comment, status, show_on_home, created_at FROM customer_reviews ORDER BY id DESC"
      );

  return NextResponse.json({ ok: true, items });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "reviews")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    id?: number;
    status?: string;
    show_on_home?: boolean | number;
  };
  if (!body.id) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  if (body.show_on_home !== undefined) {
    const val = body.show_on_home ? 1 : 0;
    await executeSql("UPDATE customer_reviews SET show_on_home = ? WHERE id = ?", [
      val,
      body.id,
    ]);
  }

  if (body.status !== undefined) {
    if (!["pending", "approved", "rejected"].includes(body.status)) {
      return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 400 });
    }
    if (body.status !== "approved") {
      await executeSql(
        "UPDATE customer_reviews SET status = ?, show_on_home = 0 WHERE id = ?",
        [body.status, body.id]
      );
    } else {
      await executeSql("UPDATE customer_reviews SET status = ? WHERE id = ?", [
        body.status,
        body.id,
      ]);
    }
  }

  if (body.status === undefined && body.show_on_home === undefined) {
    return NextResponse.json({ ok: false, error: "Nothing to update" }, { status: 400 });
  }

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

  await executeSql("DELETE FROM customer_reviews WHERE id = ?", [id]);
  return NextResponse.json({ ok: true });
}
