"use client";

import { useCallback, useEffect, useState } from "react";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import type { AdminRole, AdminUserRow } from "@/lib/types";

type TabKey =
  | "overview"
  | "messages"
  | "reviews"
  | "menu"
  | "team_gallery"
  | "users"
  | "settings";

interface KpiData {
  totalMessages: number;
  unreadMessages: number;
  pendingReviews: number;
  menuItems: number;
  teamMembers: number;
}

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  created_at: string;
}

interface CustomerReview {
  id: number;
  author_name: string;
  author_image?: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  show_on_home: number;
  created_at: string;
}

interface MenuItem {
  id: number;
  name: string;
  category: "drink" | "pastry";
  price: number;
  description: string;
  image: string;
  is_available: number;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
}

interface BusinessSettings {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  maps_url: string;
}

const ROLE_LABELS: Record<AdminRole, string> = {
  owner: "Owner",
  admin: "Admin",
  super_moderator: "Super Moderator",
  editor: "Editor",
  viewer: "Viewer",
};

const ROLE_PERMISSIONS_DESC: { role: string; access: string }[] = [
  {
    role: "Owner",
    access: "Full access + User & Role management + Business settings + Content + Moderation",
  },
  {
    role: "Admin",
    access: "All content (Menu, Team, Gallery) + Moderation (Messages, Reviews) + Business settings",
  },
  {
    role: "Super Moderator",
    access: "Contact Messages & Customer Reviews moderation only",
  },
  {
    role: "Editor",
    access: "Menu & Prices, Team & Gallery content only",
  },
  {
    role: "Viewer",
    access: "Read-only dashboard overview",
  },
];

function canAccessTab(role: AdminRole, tab: TabKey): boolean {
  if (tab === "overview") return true;
  if (tab === "messages" || tab === "reviews") {
    return role === "owner" || role === "admin" || role === "super_moderator";
  }
  if (tab === "menu" || tab === "team_gallery") {
    return role === "owner" || role === "admin" || role === "editor";
  }
  if (tab === "settings") {
    return role === "owner" || role === "admin";
  }
  if (tab === "users") {
    return role === "owner";
  }
  return false;
}

export default function AdminDashboardClient({
  currentUser,
}: {
  currentUser: AdminUserRow;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [kpis, setKpis] = useState<KpiData | null>(null);
  const [toast, setToast] = useState<string>("");

  // Messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [msgFilter, setMsgFilter] = useState<string>("all");
  const [msgSearch, setMsgSearch] = useState<string>("");

  // Reviews state
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [reviewStatus, setReviewStatus] = useState<"all" | "pending" | "approved" | "rejected">("all");

  // Menu state
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [editingMenu, setEditingMenu] = useState<MenuItem | null>(null);
  const [newMenu, setNewMenu] = useState({
    name: "",
    category: "drink" as "drink" | "pastry",
    price: "420",
    description: "",
    image: "",
  });

  // Team & Gallery state
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [newTeam, setNewTeam] = useState({ name: "", role: "", bio: "", image: "" });
  const [editingTeam, setEditingTeam] = useState<TeamMember | null>(null);

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [newGallery, setNewGallery] = useState({ src: "", alt: "" });

  // Users state
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "editor" as AdminRole,
  });

  // Settings state
  const [settings, setSettings] = useState<BusinessSettings>({
    name: "",
    tagline: "",
    address: "",
    phone: "",
    email: "",
    hours: "",
    maps_url: "",
  });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const data = (await res.json()) as { kpis: KpiData };
      setKpis(data.kpis);
    }
  }, []);

  const loadMessages = useCallback(async () => {
    const params = new URLSearchParams({ status: msgFilter, search: msgSearch });
    const res = await fetch(`/api/admin/messages?${params.toString()}`);
    if (res.ok) {
      const data = (await res.json()) as { items: ContactMessage[] };
      setMessages(data.items);
    }
  }, [msgFilter, msgSearch]);

  const loadReviews = useCallback(async () => {
    const res = await fetch(`/api/admin/reviews?status=${reviewStatus}`);
    if (res.ok) {
      const data = (await res.json()) as { items: CustomerReview[] };
      setReviews(data.items);
    }
  }, [reviewStatus]);

  const loadMenu = useCallback(async () => {
    const res = await fetch("/api/admin/menu");
    if (res.ok) {
      const data = (await res.json()) as { items: MenuItem[] };
      setMenuItems(data.items);
    }
  }, []);

  const loadTeamAndGallery = useCallback(async () => {
    const [tRes, gRes] = await Promise.all([
      fetch("/api/admin/team"),
      fetch("/api/admin/gallery"),
    ]);
    if (tRes.ok) {
      const tData = (await tRes.json()) as { items: TeamMember[] };
      setTeam(tData.items);
    }
    if (gRes.ok) {
      const gData = (await gRes.json()) as { items: GalleryItem[] };
      setGallery(gData.items);
    }
  }, []);

  const loadUsers = useCallback(async () => {
    const res = await fetch("/api/admin/users");
    if (res.ok) {
      const data = (await res.json()) as { items: AdminUserRow[] };
      setUsers(data.items);
    }
  }, []);

  const loadSettings = useCallback(async () => {
    const res = await fetch("/api/admin/settings");
    if (res.ok) {
      const data = (await res.json()) as { settings: BusinessSettings };
      if (data.settings) setSettings(data.settings);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  useEffect(() => {
    if (activeTab === "messages") void loadMessages();
    if (activeTab === "reviews") void loadReviews();
    if (activeTab === "menu") void loadMenu();
    if (activeTab === "team_gallery") void loadTeamAndGallery();
    if (activeTab === "users") void loadUsers();
    if (activeTab === "settings") void loadSettings();
  }, [
    activeTab,
    loadMessages,
    loadReviews,
    loadMenu,
    loadTeamAndGallery,
    loadUsers,
    loadSettings,
  ]);

  const allNavItems: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "messages", label: "Contact Messages" },
    { key: "reviews", label: "Customer Reviews" },
    { key: "menu", label: "Menu & Prices" },
    { key: "team_gallery", label: "Team & Gallery" },
    { key: "users", label: "Create User" },
    { key: "settings", label: "Business Settings" },
  ];
  const navItems = allNavItems.filter((item) =>
    canAccessTab(currentUser.role, item.key)
  );

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Top Bar */}
      <header className="border-b border-gray-200 bg-[#152238] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight">
              Bengal Brews Admin
            </h1>
            <p className="text-xs text-gray-300">
              Signed in as <span className="font-semibold text-white">{currentUser.name}</span>{" "}
              <span className="ml-1.5 rounded-full bg-[#C07A48] px-2 py-0.5 text-[11px] font-semibold text-white">
                {ROLE_LABELS[currentUser.role]}
              </span>
            </p>
          </div>
          <AdminLogoutButton />
        </div>
      </header>

      {toast && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6">
          <div className="rounded-lg bg-[#152238] px-4 py-2.5 text-sm font-medium text-white shadow-sm">
            {toast}
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        {/* Sidebar (horizontal scrollable tabs on mobile, vertical sidebar on desktop) */}
        <aside className="min-w-0 lg:col-span-3">
          <nav className="flex gap-1.5 overflow-x-auto rounded-xl bg-white p-2 shadow-sm lg:block lg:space-y-1 lg:p-3">
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors lg:w-full ${
                    active
                      ? "bg-[#152238] text-white"
                      : "text-[#152238] hover:bg-[#ECF0F1]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-[#C07A48]" />}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 lg:col-span-9">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                  { label: "Total Messages", value: kpis?.totalMessages ?? 0 },
                  { label: "Unread Messages", value: kpis?.unreadMessages ?? 0, accent: true },
                  { label: "Pending Reviews", value: kpis?.pendingReviews ?? 0, accent: true },
                  { label: "Menu Items", value: kpis?.menuItems ?? 0 },
                  { label: "Team Members", value: kpis?.teamMembers ?? 0 },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl bg-white p-5 shadow-sm"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-[#4A5568]">
                      {card.label}
                    </p>
                    <p
                      className={`mt-2 font-serif text-3xl font-bold ${
                        card.accent ? "text-[#C07A48]" : "text-[#152238]"
                      }`}
                    >
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>

              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  Role Permissions Overview
                </h2>
                <p className="mt-1 text-sm text-[#4A5568]">
                  Your current role is{" "}
                  <span className="font-semibold text-[#C07A48]">
                    {ROLE_LABELS[currentUser.role]}
                  </span>
                  . Below is the access matrix for Bengal Brews staff:
                </p>
                <div className="mt-4 divide-y divide-gray-100">
                  {ROLE_PERMISSIONS_DESC.map((item) => (
                    <div
                      key={item.role}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-semibold text-[#152238]">
                        {item.role}
                      </span>
                      <span className="text-sm text-[#4A5568]">{item.access}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* CONTACT MESSAGES */}
          {activeTab === "messages" && (
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  Contact Messages
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(["all", "unread", "read", "archived"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setMsgFilter(status)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        msgFilter === status
                          ? "bg-[#152238] text-white"
                          : "bg-[#ECF0F1] text-[#152238]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <input
                  type="text"
                  value={msgSearch}
                  onChange={(e) => setMsgSearch(e.target.value)}
                  placeholder="Search by name, email, subject, or message..."
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-[#152238] focus:border-[#152238] focus:outline-none"
                />
              </div>

              <div className="mt-5 space-y-3">
                {messages.length === 0 ? (
                  <p className="text-sm text-[#4A5568]">No messages found.</p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-lg border border-gray-200 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#152238]">
                              {m.subject}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase ${
                                m.status === "unread"
                                  ? "bg-[#C07A48]/20 text-[#C07A48]"
                                  : m.status === "read"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              {m.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#4A5568]">
                            From {m.name} ({m.email}) • {m.created_at}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              const next = m.status === "unread" ? "read" : "unread";
                              await fetch("/api/admin/messages", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: m.id, status: next }),
                              });
                              void loadMessages();
                              void loadOverview();
                            }}
                            className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#152238] hover:bg-[#ECF0F1]"
                          >
                            {m.status === "unread" ? "Mark Read" : "Mark Unread"}
                          </button>
                          {m.status !== "archived" && (
                            <button
                              type="button"
                              onClick={async () => {
                                await fetch("/api/admin/messages", {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ id: m.id, status: "archived" }),
                                });
                                void loadMessages();
                                void loadOverview();
                              }}
                              className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#152238] hover:bg-[#ECF0F1]"
                            >
                              Archive
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/messages?id=${m.id}`, {
                                method: "DELETE",
                              });
                              void loadMessages();
                              void loadOverview();
                              showToast("Message deleted.");
                            }}
                            className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="mt-2.5 text-sm text-[#152238]">{m.message}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}

          {/* CUSTOMER REVIEWS */}
          {activeTab === "reviews" && (
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#152238]">
                    Customer Reviews
                  </h2>
                  <p className="mt-0.5 text-xs text-[#4A5568]">
                    Toggle which approved reviews appear on the Home page (/). All approved reviews appear on /reviews.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["all", "pending", "approved", "rejected"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setReviewStatus(status)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                        reviewStatus === status
                          ? "bg-[#152238] text-white"
                          : "bg-[#ECF0F1] text-[#152238] hover:bg-[#dce2e5]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {reviews.length === 0 ? (
                  <p className="text-sm text-[#4A5568]">
                    No {reviewStatus === "all" ? "" : `${reviewStatus} `}reviews.
                  </p>
                ) : (
                  reviews.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#C07A48]/40"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-[#152238]">
                              {r.author_name}
                            </p>
                            <span className="text-xs text-[#C07A48]">
                              {"★".repeat(Math.floor(Number(r.rating)))}
                              {Number(r.rating) % 1 !== 0 ? "½" : ""}
                              <span className="ml-1 font-medium text-[#152238]">
                                ({Number(r.rating).toFixed(1)})
                              </span>
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                r.status === "approved"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : r.status === "rejected"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {r.status}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#4A5568]">{r.created_at}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {r.status === "approved" && (
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 bg-[#F8FAFB] px-2.5 py-1 text-xs font-medium text-[#152238]">
                              <span>Home</span>
                              <button
                                type="button"
                                role="switch"
                                aria-checked={r.show_on_home === 1}
                                aria-label={`Show ${r.author_name}'s review on Home page`}
                                onClick={async () => {
                                  const next = r.show_on_home === 1 ? 0 : 1;
                                  await fetch("/api/admin/reviews", {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                      id: r.id,
                                      show_on_home: next,
                                    }),
                                  });
                                  void loadReviews();
                                  showToast(
                                    next === 1
                                      ? "Added to Home page."
                                      : "Removed from Home page (kept on /reviews)."
                                  );
                                }}
                                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                  r.show_on_home === 1
                                    ? "bg-[#C07A48]"
                                    : "bg-gray-300"
                                }`}
                              >
                                <span
                                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                                    r.show_on_home === 1
                                      ? "translate-x-4.5"
                                      : "translate-x-0.5"
                                  }`}
                                />
                              </button>
                            </label>
                          )}
                          {r.status !== "approved" && (
                            <button
                              type="button"
                              onClick={async () => {
                                await fetch("/api/admin/reviews", {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ id: r.id, status: "approved" }),
                                });
                                void loadReviews();
                                void loadOverview();
                                showToast("Review approved.");
                              }}
                              className="rounded bg-[#152238] px-2.5 py-1 text-xs font-medium text-white"
                            >
                              Approve
                            </button>
                          )}
                          {r.status !== "rejected" && (
                            <button
                              type="button"
                              onClick={async () => {
                                await fetch("/api/admin/reviews", {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ id: r.id, status: "rejected" }),
                                });
                                void loadReviews();
                                void loadOverview();
                                showToast("Review rejected.");
                              }}
                              className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#152238]"
                            >
                              Reject
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/reviews?id=${r.id}`, {
                                method: "DELETE",
                              });
                              void loadReviews();
                              void loadOverview();
                              showToast("Review deleted.");
                            }}
                            className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-[#152238]">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}

          {/* MENU & PRICES */}
          {activeTab === "menu" && (
            <div className="space-y-6">
              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  {editingMenu ? "Edit Menu Item" : "Add Menu Item"}
                </h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (editingMenu) {
                      await fetch("/api/admin/menu", {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(editingMenu),
                      });
                      setEditingMenu(null);
                      showToast("Menu item updated.");
                    } else {
                      await fetch("/api/admin/menu", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          ...newMenu,
                          price: Number(newMenu.price),
                        }),
                      });
                      setNewMenu({
                        name: "",
                        category: "drink",
                        price: "420",
                        description: "",
                        image: "",
                      });
                      showToast("Menu item added.");
                    }
                    void loadMenu();
                    void loadOverview();
                  }}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Item name"
                    value={editingMenu ? editingMenu.name : newMenu.name}
                    onChange={(e) =>
                      editingMenu
                        ? setEditingMenu({ ...editingMenu, name: e.target.value })
                        : setNewMenu({ ...newMenu, name: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <select
                    value={editingMenu ? editingMenu.category : newMenu.category}
                    onChange={(e) => {
                      const cat = e.target.value as "drink" | "pastry";
                      if (editingMenu) {
                        setEditingMenu({ ...editingMenu, category: cat });
                      } else {
                        setNewMenu({ ...newMenu, category: cat });
                      }
                    }}
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="drink">Drink</option>
                    <option value="pastry">Pastry</option>
                  </select>
                  <input
                    type="number"
                    required
                    min={0}
                    placeholder="Price (BDT)"
                    value={editingMenu ? editingMenu.price : newMenu.price}
                    onChange={(e) =>
                      editingMenu
                        ? setEditingMenu({
                            ...editingMenu,
                            price: Number(e.target.value),
                          })
                        : setNewMenu({ ...newMenu, price: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Image path (e.g. /images/menu/...)"
                    value={editingMenu ? editingMenu.image : newMenu.image}
                    onChange={(e) =>
                      editingMenu
                        ? setEditingMenu({ ...editingMenu, image: e.target.value })
                        : setNewMenu({ ...newMenu, image: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Short description"
                    value={
                      editingMenu ? editingMenu.description : newMenu.description
                    }
                    onChange={(e) =>
                      editingMenu
                        ? setEditingMenu({
                            ...editingMenu,
                            description: e.target.value,
                          })
                        : setNewMenu({ ...newMenu, description: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm sm:col-span-2"
                  />
                  <div className="flex gap-2 sm:col-span-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-[#152238] px-4 py-2 text-sm font-semibold text-white"
                    >
                      {editingMenu ? "Save Changes" : "Add Item"}
                    </button>
                    {editingMenu && (
                      <button
                        type="button"
                        onClick={() => setEditingMenu(null)}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-[#152238]"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </section>

              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-[#152238]">
                  Current Menu ({menuItems.length})
                </h3>
                <div className="mt-4 divide-y divide-gray-100">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-[#152238]">
                          {item.name}{" "}
                          <span className="ml-2 rounded bg-[#ECF0F1] px-2 py-0.5 text-xs capitalize text-[#4A5568]">
                            {item.category}
                          </span>
                          <span className="ml-2 font-bold text-[#C07A48]">
                            ৳{item.price}
                          </span>
                        </p>
                        <p className="text-xs text-[#4A5568]">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingMenu(item)}
                          className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#152238]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/menu?id=${item.id}`, {
                              method: "DELETE",
                            });
                            void loadMenu();
                            void loadOverview();
                            showToast("Menu item deleted.");
                          }}
                          className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* TEAM & GALLERY */}
          {activeTab === "team_gallery" && (
            <div className="space-y-6">
              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  Team Members ({team.length})
                </h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (editingTeam) {
                      await fetch("/api/admin/team", {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(editingTeam),
                      });
                      setEditingTeam(null);
                      showToast("Team member updated.");
                    } else {
                      await fetch("/api/admin/team", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(newTeam),
                      });
                      setNewTeam({ name: "", role: "", bio: "", image: "" });
                      showToast("Team member added.");
                    }
                    void loadTeamAndGallery();
                    void loadOverview();
                  }}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    value={editingTeam ? editingTeam.name : newTeam.name}
                    onChange={(e) =>
                      editingTeam
                        ? setEditingTeam({ ...editingTeam, name: e.target.value })
                        : setNewTeam({ ...newTeam, name: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Role (e.g. Head Barista)"
                    value={editingTeam ? editingTeam.role : newTeam.role}
                    onChange={(e) =>
                      editingTeam
                        ? setEditingTeam({ ...editingTeam, role: e.target.value })
                        : setNewTeam({ ...newTeam, role: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={editingTeam ? editingTeam.image : newTeam.image}
                    onChange={(e) =>
                      editingTeam
                        ? setEditingTeam({ ...editingTeam, image: e.target.value })
                        : setNewTeam({ ...newTeam, image: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Short bio"
                    value={editingTeam ? editingTeam.bio : newTeam.bio}
                    onChange={(e) =>
                      editingTeam
                        ? setEditingTeam({ ...editingTeam, bio: e.target.value })
                        : setNewTeam({ ...newTeam, bio: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm sm:col-span-2"
                  />
                  <div className="flex gap-2 sm:col-span-2">
                    <button
                      type="submit"
                      className="rounded-lg bg-[#152238] px-4 py-2 text-sm font-semibold text-white"
                    >
                      {editingTeam ? "Save Member" : "Add Member"}
                    </button>
                    {editingTeam && (
                      <button
                        type="button"
                        onClick={() => setEditingTeam(null)}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="mt-5 divide-y divide-gray-100">
                  {team.map((m) => (
                    <div
                      key={m.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-[#152238]">
                          {m.name}{" "}
                          <span className="text-xs font-medium text-[#C07A48]">
                            • {m.role}
                          </span>
                        </p>
                        <p className="text-xs text-[#4A5568]">{m.bio}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingTeam(m)}
                          className="rounded border border-gray-300 px-2.5 py-1 text-xs font-medium text-[#152238]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/team?id=${m.id}`, {
                              method: "DELETE",
                            });
                            void loadTeamAndGallery();
                            void loadOverview();
                            showToast("Team member removed.");
                          }}
                          className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  Gallery Items ({gallery.length})
                </h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await fetch("/api/admin/gallery", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(newGallery),
                    });
                    setNewGallery({ src: "", alt: "" });
                    void loadTeamAndGallery();
                    showToast("Gallery item added.");
                  }}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Image URL (e.g. /images/gallery/...)"
                    value={newGallery.src}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, src: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Alt description"
                    value={newGallery.alt}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, alt: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-fit rounded-lg bg-[#152238] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Add Gallery Image
                  </button>
                </form>

                <div className="mt-5 divide-y divide-gray-100">
                  {gallery.map((g) => (
                    <div
                      key={g.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#152238]">
                          {g.alt}
                        </p>
                        <p className="text-xs text-[#4A5568]">{g.src}</p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/gallery?id=${g.id}`, {
                            method: "DELETE",
                          });
                          void loadTeamAndGallery();
                          showToast("Gallery item deleted.");
                        }}
                        className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* USERS & ROLES */}
          {activeTab === "users" && (
            <div className="space-y-6">
              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="font-serif text-xl font-semibold text-[#152238]">
                  Add New User
                </h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch("/api/admin/users", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(newUser),
                    });
                    if (res.ok) {
                      setNewUser({
                        name: "",
                        email: "",
                        password: "",
                        role: "editor",
                      });
                      void loadUsers();
                      showToast("User created.");
                    } else {
                      const err = (await res.json()) as { error?: string };
                      showToast(err.error ?? "Failed to create user.");
                    }
                  }}
                  className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={newUser.name}
                    onChange={(e) =>
                      setNewUser({ ...newUser, name: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={newUser.email}
                    onChange={(e) =>
                      setNewUser({ ...newUser, email: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    value={newUser.password}
                    onChange={(e) =>
                      setNewUser({ ...newUser, password: e.target.value })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({
                        ...newUser,
                        role: e.target.value as AdminRole,
                      })
                    }
                    className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="owner">Owner</option>
                    <option value="admin">Admin</option>
                    <option value="super_moderator">Super Moderator</option>
                    <option value="editor">Editor</option>
                    <option value="viewer">Viewer</option>
                  </select>
                  <button
                    type="submit"
                    className="w-fit rounded-lg bg-[#152238] px-4 py-2 text-sm font-semibold text-white"
                  >
                    Create User
                  </button>
                </form>
              </section>

              <section className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-[#152238]">
                  Accounts ({users.length})
                </h3>
                <div className="mt-4 divide-y divide-gray-100">
                  {users.map((u) => (
                    <div
                      key={u.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="font-semibold text-[#152238]">
                          {u.name}{" "}
                          <span className="ml-2 rounded-full bg-[#C07A48]/15 px-2 py-0.5 text-xs font-semibold text-[#C07A48]">
                            {ROLE_LABELS[u.role]}
                          </span>
                        </p>
                        <p className="text-xs text-[#4A5568]">{u.email}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={u.role}
                          disabled={u.id === currentUser.id}
                          onChange={async (e) => {
                            await fetch("/api/admin/users", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: u.id,
                                role: e.target.value,
                              }),
                            });
                            void loadUsers();
                            showToast("Role updated.");
                          }}
                          className="rounded border border-gray-300 px-2 py-1 text-xs"
                        >
                          <option value="owner">Owner</option>
                          <option value="admin">Admin</option>
                          <option value="super_moderator">Super Moderator</option>
                          <option value="editor">Editor</option>
                          <option value="viewer">Viewer</option>
                        </select>
                        {u.id !== currentUser.id && (
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/users?id=${u.id}`, {
                                method: "DELETE",
                              });
                              void loadUsers();
                              showToast("User deleted.");
                            }}
                            className="rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* BUSINESS SETTINGS */}
          {activeTab === "settings" && (
            <section className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-[#152238]">
                Business Settings
              </h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await fetch("/api/admin/settings", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(settings),
                  });
                  if (res.ok) {
                    showToast("Business settings saved.");
                  }
                }}
                className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Shop Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.name}
                    onChange={(e) =>
                      setSettings({ ...settings, name: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Tagline
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.tagline}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={settings.email}
                    onChange={(e) =>
                      setSettings({ ...settings, email: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Opening Hours
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.hours}
                    onChange={(e) =>
                      setSettings({ ...settings, hours: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#4A5568]">
                    Address
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.address}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#152238] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Save Settings
                  </button>
                </div>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
