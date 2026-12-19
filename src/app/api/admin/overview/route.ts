import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentAdminUser } from "@/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const totalMessages = (
    db.prepare("SELECT COUNT(*) as count FROM contact_messages").get() as { count: number }
  ).count;
  const unreadMessages = (
    db
      .prepare("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'unread'")
      .get() as { count: number }
  ).count;
  const pendingReviews = (
    db
      .prepare("SELECT COUNT(*) as count FROM customer_reviews WHERE status = 'pending'")
      .get() as { count: number }
  ).count;
  const menuItems = (
    db.prepare("SELECT COUNT(*) as count FROM menu_items").get() as { count: number }
  ).count;
  const teamMembers = (
    db.prepare("SELECT COUNT(*) as count FROM team_members").get() as { count: number }
  ).count;

  return NextResponse.json({
    ok: true,
    user,
    kpis: {
      totalMessages,
      unreadMessages,
      pendingReviews,
      menuItems,
      teamMembers,
    },
  });
}
