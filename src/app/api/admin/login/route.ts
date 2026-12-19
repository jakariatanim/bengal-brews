import { NextResponse } from "next/server";
import { getDb, verifyPassword, type AdminRole } from "@/lib/db";
import { ADMIN_COOKIE_NAME, createAdminSession } from "@/lib/adminAuth";

interface LoginPayload {
  email?: string;
  password?: string;
}

interface UserLoginRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: AdminRole;
  is_active: number;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginPayload;
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (!password) {
      return NextResponse.json(
        { ok: false, error: "Password is required." },
        { status: 400 }
      );
    }

    const db = getDb();
    let user: UserLoginRow | undefined;

    if (email) {
      user = db
        .prepare(
          "SELECT id, name, email, password_hash, role, is_active FROM admin_users WHERE lower(email) = ? LIMIT 1"
        )
        .get(email) as UserLoginRow | undefined;
    } else {
      // Backward-compatible password-only login for Owner
      user = db
        .prepare(
          "SELECT id, name, email, password_hash, role, is_active FROM admin_users WHERE role = 'owner' ORDER BY id ASC LIMIT 1"
        )
        .get() as UserLoginRow | undefined;
    }

    if (!user || user.is_active !== 1 || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { rawToken } = createAdminSession(user.id);
    const response = NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
    response.cookies.set(ADMIN_COOKIE_NAME, rawToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
