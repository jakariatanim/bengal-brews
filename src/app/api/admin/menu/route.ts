import { NextResponse } from "next/server";
import { executeSql, queryAll } from "@/lib/d1Adapter";
import { getCurrentAdminUser, hasPermission } from "@/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "menu")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const items = await queryAll(
    "SELECT id, name, category, price, description, image, is_available, created_at FROM menu_items ORDER BY category ASC, id ASC"
  );
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "menu")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    name?: string;
    category?: string;
    price?: number;
    description?: string;
    image?: string;
  };
  const name = body.name?.trim() ?? "";
  const category = body.category === "pastry" ? "pastry" : "drink";
  const price = Number(body.price);
  const description = body.description?.trim() ?? "";
  const image = body.image?.trim() ?? "";

  if (!name || !description || Number.isNaN(price) || price < 0) {
    return NextResponse.json({ ok: false, error: "Invalid menu item fields" }, { status: 400 });
  }

  const { lastInsertId } = await executeSql(
    "INSERT INTO menu_items (name, category, price, description, image) VALUES (?, ?, ?, ?, ?)",
    [name, category, Math.round(price), description, image]
  );

  return NextResponse.json({ ok: true, id: lastInsertId });
}

export async function PATCH(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "menu")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as {
    id?: number;
    name?: string;
    category?: string;
    price?: number;
    description?: string;
    image?: string;
    is_available?: number;
  };

  if (!body.id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  const name = body.name?.trim() ?? "";
  const category = body.category === "pastry" ? "pastry" : "drink";
  const price = Number(body.price);
  const description = body.description?.trim() ?? "";
  const image = body.image?.trim() ?? "";
  const isAvailable = body.is_available === 0 ? 0 : 1;

  if (!name || !description || Number.isNaN(price) || price < 0) {
    return NextResponse.json({ ok: false, error: "Invalid menu item fields" }, { status: 400 });
  }

  await executeSql(
    "UPDATE menu_items SET name = ?, category = ?, price = ?, description = ?, image = ?, is_available = ? WHERE id = ?",
    [name, category, Math.round(price), description, image, isAvailable, body.id]
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const user = await getCurrentAdminUser();
  if (!user) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  if (!hasPermission(user.role, "menu")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  await executeSql("DELETE FROM menu_items WHERE id = ?", [id]);
  return NextResponse.json({ ok: true });
}
