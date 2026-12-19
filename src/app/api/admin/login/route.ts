import { NextResponse } from "next/server";
import { queryFirst } from "@/lib/d1Adapter";
import { verifyPassword, type AdminRole } from "@/lib/types";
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

    let user: UserLoginRow | null = null;

    if (email) {
      user = await queryFirst<UserLoginRow>(
        "SELECT id, name, email, password_hash, role, is_active FROM admin_users WHERE lower(email) = ? LIMIT 1",
        [email]
      );
    } else {
      user = await queryFirst<UserLoginRow>(
        "SELECT id, name, email, password_hash, role, is_active FROM admin_users WHERE role = 'owner' ORDER BY id ASC LIMIT 1"
      );
    }

    if (
      !user ||
      user.is_active !== 1 ||
      !verifyPassword(password, user.password_hash)
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { rawToken } = await createAdminSession(user.id);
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
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch (err) {
    console.error("[POST /api/admin/login] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
