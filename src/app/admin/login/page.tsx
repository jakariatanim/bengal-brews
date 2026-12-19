"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Login failed.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-xl bg-white p-8 shadow-sm">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-[#C07A48]/15 px-3 py-1 text-xs font-semibold text-[#C07A48]">
            Bengal Brews Staff Portal
          </span>
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#152238]">
            Admin Sign In
          </h1>
          <p className="mt-1 text-sm text-[#4A5568]">
            Sign in with your staff email and password to access the dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-[#152238]"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238]"
              placeholder="owner@bengalbrews.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-[#152238]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238]"
              placeholder="Enter password"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#152238] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3152] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {process.env.NODE_ENV === "development" && (
          <div className="mt-6 rounded-lg bg-[#ECF0F1] p-3.5 text-xs text-[#4A5568]">
            <p className="font-semibold text-[#152238]">Local Role Accounts:</p>
            <ul className="mt-1.5 space-y-1">
              <li>
                <span className="font-medium text-[#152238]">Owner:</span>{" "}
                owner@bengalbrews.com / bengalbrews-admin-local
              </li>
              <li>
                <span className="font-medium text-[#152238]">Admin:</span>{" "}
                admin@bengalbrews.com / admin1234
              </li>
              <li>
                <span className="font-medium text-[#152238]">Super Mod:</span>{" "}
                mod@bengalbrews.com / mod1234
              </li>
              <li>
                <span className="font-medium text-[#152238]">Editor:</span>{" "}
                editor@bengalbrews.com / editor1234
              </li>
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
