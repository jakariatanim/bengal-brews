import { redirect } from "next/navigation";
import { getCurrentAdminUser } from "@/lib/adminAuth";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export default async function AdminDashboardPage() {
  const user = await getCurrentAdminUser();
  if (!user) {
    redirect("/admin/login");
  }

  return <AdminDashboardClient currentUser={user} />;
}
