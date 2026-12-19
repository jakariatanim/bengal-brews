import { NextResponse } from "next/server";
import { executeSql, queryAll, queryFirst } from "@/lib/d1Adapter";
import { hashPassword, type AdminRole } from "@/lib/types";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

const VALID_ROLES: AdminRole[] = ["owner", "admin", "super_moderator", "editor", "viewer"];

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "users")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const items = await queryAll(
    "SELECT id, name, email, role, is_active, created_at FROM admin_users ORDER BY id ASC"
  );
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "users")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
    role?: AdminRole;
  };
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";
  const role = body.role;

  if (!name || !email || !password || !role || !VALID_ROLES.includes(role)) {
    return NextResponse.json({ ok: false, error: "Invalid user details." }, { status: 400 });
  }

  const existing = await queryFirst(
    "SELECT id FROM admin_users WHERE lower(email) = ?",
    [email]
  );
  if (existing) {
    return NextResponse.json({ ok: false, error: "Email already exists." }, { status: 409 });
  }

  const { lastInsertId } = await executeSql(
    "INSERT INTO admin_users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [name, email, hashPassword(password), role]
  );

  return NextResponse.json({ ok: true, id: lastInsertId });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "users")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    id?: number;
    role?: AdminRole;
    is_active?: number;
  };
  if (!body.id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  if (body.role && VALID_ROLES.includes(body.role)) {
    await executeSql("UPDATE admin_users SET role = ? WHERE id = ?", [
      body.role,
      body.id,
    ]);
  }
  if (body.is_active === 0 || body.is_active === 1) {
    if (body.id === user.id && body.is_active === 0) {
      return NextResponse.json(
        { ok: false, error: "Cannot deactivate your own account." },
        { status: 400 }
      );
    }
    await executeSql("UPDATE admin_users SET is_active = ? WHERE id = ?", [
      body.is_active,
      body.id,
    ]);
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "users")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  if (id === user.id) {
    return NextResponse.json(
      { ok: false, error: "Cannot delete your own account." },
      { status: 400 }
    );
  }

  await executeSql("DELETE FROM admin_users WHERE id = ?", [id]);
  return NextResponse.json({ ok: true });
}
