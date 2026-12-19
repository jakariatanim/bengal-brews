import { NextResponse } from "next/server";
import { queryFirst } from "@/lib/d1Adapter";
import { getCurrentAdminUser } from "@/lib/adminAuth";

export async function GET() {
  const user = await getCurrentAdminUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [totalMsg, unreadMsg, pendingRev, menuCnt, teamCnt] = await Promise.all([
    queryFirst<{ count: number }>("SELECT COUNT(*) as count FROM contact_messages"),
    queryFirst<{ count: number }>(
      "SELECT COUNT(*) as count FROM contact_messages WHERE status = 'unread'"
    ),
    queryFirst<{ count: number }>(
      "SELECT COUNT(*) as count FROM customer_reviews WHERE status = 'pending'"
    ),
    queryFirst<{ count: number }>("SELECT COUNT(*) as count FROM menu_items"),
    queryFirst<{ count: number }>("SELECT COUNT(*) as count FROM team_members"),
  ]);

  return NextResponse.json({
    ok: true,
    user,
    kpis: {
      totalMessages: Number(totalMsg?.count ?? 0),
      unreadMessages: Number(unreadMsg?.count ?? 0),
      pendingReviews: Number(pendingRev?.count ?? 0),
      menuItems: Number(menuCnt?.count ?? 0),
      teamMembers: Number(teamCnt?.count ?? 0),
    },
  });
}
