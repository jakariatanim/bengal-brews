"use client";

import { useRouter } from "next/navigation";

export default function AdminLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-lg border border-[#152238] px-4 py-2 text-sm font-medium text-[#152238] transition-colors hover:bg-[#152238] hover:text-white"
    >
      Sign Out
    </button>
  );
}
