import React from "react";
import { SITE_INFO } from "@/content/siteData";

function DemoForm({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-4">
      <div className={compact ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "space-y-4"}>
        <div>
          <label className="block text-xs font-semibold tracking-wider text-[#152238] uppercase">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238]"
            readOnly
          />
        </div>
        <div>
          <label className="block text-xs font-semibold tracking-wider text-[#152238] uppercase">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238]"
            readOnly
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold tracking-wider text-[#152238] uppercase">
          Subject
        </label>
        <input
          type="text"
          placeholder="How can we help?"
          className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238]"
          readOnly
        />
      </div>
      <div>
        <label className="block text-xs font-semibold tracking-wider text-[#152238] uppercase">
          Message
        </label>
        <textarea
          rows={3}
          placeholder="Write your message here..."
          className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238]"
          readOnly
        />
      </div>
      <button
        type="button"
        className="rounded-full bg-[#152238] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C07A48]"
      >
        Send Message
      </button>
    </div>
  );
}

function MapPlaceholder({ height = "h-56" }: { height?: string }) {
  return (
    <div
      className={`flex ${height} w-full items-center justify-center rounded-xl border border-[#152238]/20 bg-[#ECF0F1] text-sm font-medium text-[#4A5568]`}
    >
      Google Map — House #23, Road #23, Sector 07, Uttara
    </div>
  );
}

export default function PreviewContactPage() {
  return (
    <main className="min-h-screen bg-[#ECF0F1] py-12">
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
        <div className="rounded-2xl border border-[#152238]/20 bg-white p-6 text-center shadow-md">
          <h1 className="font-serif text-3xl font-bold text-[#152238]">
            Contact Page — 5 Professional Design Options
          </h1>
          <p className="mt-2 text-sm text-[#4A5568]">
            Scroll down to compare all 5 options live. Pick your favorite number!
          </p>
        </div>

        {/* Option 1 */}
        <section>
          <h2 className="mb-6 font-serif text-2xl font-bold text-[#152238]">
            Option 1 — 4 Top Info Cards + 2-Column Form &amp; Map Below
          </h2>
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Address", "House #23, Road #23, Sector 07, Uttara"],
              ["Phone", SITE_INFO.phone],
              ["Email", SITE_INFO.email],
              ["Hours", SITE_INFO.hours],
            ].map(([label, val]) => (
              <div
                key={label}
                className="rounded-2xl border border-[#152238]/20 border-t-4 border-t-[#C07A48] bg-white p-5 shadow-md"
              >
                <p className="text-xs font-semibold tracking-widest text-[#C07A48] uppercase">
                  {label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#152238]">
                  {val}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#152238]/20 bg-white p-7 shadow-md lg:col-span-6">
              <h3 className="mb-4 font-serif text-2xl font-bold text-[#152238]">
                Send a Message
              </h3>
              <DemoForm compact />
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-[#152238]/20 bg-white p-7 shadow-md lg:col-span-6">
              <MapPlaceholder height="h-72" />
              <div className="mt-4">
                <span className="inline-block rounded-full bg-[#152238] px-6 py-2.5 text-sm font-semibold text-white">
                  Open in Google Maps
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Option 2 */}
        <section>
          <h2 className="mb-6 font-serif text-2xl font-bold text-[#152238]">
            Option 2 — Unified Split Card (Dark-Slate Info Left + White Form Right)
          </h2>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-lg lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-[#152238] p-8 text-white lg:col-span-5">
              <div>
                <h3 className="font-serif text-3xl font-bold">
                  Visit Bengal Brews
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  We would love to hear from you or welcome you in person.
                </p>
                <div className="mt-8 space-y-4 text-sm">
                  <p><strong className="text-[#E8B892]">Address:</strong> {SITE_INFO.address}</p>
                  <p><strong className="text-[#E8B892]">Phone:</strong> {SITE_INFO.phone}</p>
                  <p><strong className="text-[#E8B892]">Email:</strong> {SITE_INFO.email}</p>
                  <p><strong className="text-[#E8B892]">Hours:</strong> {SITE_INFO.hours}</p>
                </div>
              </div>
              <div className="mt-8">
                <span className="inline-block rounded-full bg-[#C07A48] px-6 py-2.5 text-sm font-semibold text-white">
                  Open in Google Maps
                </span>
              </div>
            </div>
            <div className="p-8 lg:col-span-7">
              <h3 className="mb-5 font-serif text-2xl font-bold text-[#152238]">
                Send a Message
              </h3>
              <DemoForm compact />
            </div>
          </div>
        </section>

        {/* Option 3 */}
        <section>
          <h2 className="mb-6 font-serif text-2xl font-bold text-[#152238]">
            Option 3 — Form + Cafe Photo &amp; Info, Full-Width Map Below
          </h2>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#152238]/20 bg-white p-7 shadow-md lg:col-span-7">
                <h3 className="mb-4 font-serif text-2xl font-bold text-[#152238]">
                  Send a Message
                </h3>
                <DemoForm compact />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md lg:col-span-5">
                <img
                  src="/images/gallery/coffee-shop.jpg"
                  alt="Bengal Brews Cafe"
                  className="h-48 w-full object-cover"
                />
                <div className="space-y-2 p-6 text-sm text-[#4A5568]">
                  <h3 className="font-serif text-xl font-bold text-[#152238]">
                    Visit Bengal Brews
                  </h3>
                  <p><strong>Address:</strong> {SITE_INFO.address}</p>
                  <p><strong>Phone:</strong> {SITE_INFO.phone}</p>
                  <p><strong>Hours:</strong> {SITE_INFO.hours}</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-[#152238]/20 bg-white p-4 shadow-md">
              <MapPlaceholder height="h-64" />
            </div>
          </div>
        </section>

        {/* Option 4 */}
        <section>
          <h2 className="mb-6 font-serif text-2xl font-bold text-[#152238]">
            Option 4 — Centered Form Card + 3 Info Cards Below
          </h2>
          <div className="space-y-6">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#152238]/20 bg-white p-8 shadow-md">
              <h3 className="mb-5 text-center font-serif text-2xl font-bold text-[#152238]">
                Send Us a Message
              </h3>
              <DemoForm compact />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                ["Location", SITE_INFO.address],
                ["Contact", `${SITE_INFO.phone} • ${SITE_INFO.email}`],
                ["Opening Hours", SITE_INFO.hours],
              ].map(([t, d]) => (
                <div
                  key={t}
                  className="rounded-2xl border border-[#152238]/20 bg-white p-6 text-center shadow-md"
                >
                  <h4 className="font-serif text-lg font-bold text-[#152238]">
                    {t}
                  </h4>
                  <p className="mt-2 text-sm text-[#4A5568]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Option 5 */}
        <section className="pb-16">
          <h2 className="mb-6 font-serif text-2xl font-bold text-[#152238]">
            Option 5 — Asymmetric 7/5 Grid (Large Form Left + Stacked Info &amp; Map Right)
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#152238]/20 bg-white p-8 shadow-md lg:col-span-7">
              <h3 className="mb-5 font-serif text-2xl font-bold text-[#152238]">
                Send a Message
              </h3>
              <DemoForm />
            </div>
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#152238]/20 bg-white p-6 shadow-md">
                <h3 className="font-serif text-xl font-bold text-[#152238]">
                  Visit Bengal Brews
                </h3>
                <div className="mt-3 space-y-2 text-sm text-[#4A5568]">
                  <p><strong>Address:</strong> {SITE_INFO.address}</p>
                  <p><strong>Phone:</strong> {SITE_INFO.phone}</p>
                  <p><strong>Email:</strong> {SITE_INFO.email}</p>
                  <p><strong>Hours:</strong> {SITE_INFO.hours}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-[#152238]/20 bg-white p-4 shadow-md">
                <MapPlaceholder height="h-52" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
