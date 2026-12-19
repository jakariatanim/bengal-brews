import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "settings")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const db = getDb();
  const settings = db
    .prepare(
      "SELECT id, name, tagline, address, phone, email, hours, maps_url, updated_at FROM business_settings WHERE id = 1"
    )
    .get();
  return NextResponse.json({ ok: true, settings });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "settings")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    name?: string;
    tagline?: string;
    address?: string;
    phone?: string;
    email?: string;
    hours?: string;
    maps_url?: string;
  };

  const name = body.name?.trim() ?? "";
  const tagline = body.tagline?.trim() ?? "";
  const address = body.address?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const hours = body.hours?.trim() ?? "";
  const mapsUrl = body.maps_url?.trim() ?? "";

  if (!name || !tagline || !address || !phone || !email || !hours) {
    return NextResponse.json({ ok: false, error: "All required fields must be filled." }, { status: 400 });
  }

  const db = getDb();
  db.prepare(
    `UPDATE business_settings
     SET name = ?, tagline = ?, address = ?, phone = ?, email = ?, hours = ?, maps_url = ?, updated_at = datetime('now')
     WHERE id = 1`
  ).run(name, tagline, address, phone, email, hours, mapsUrl);

  return NextResponse.json({ ok: true });
}
