import Link from "next/link";
import { SITE_INFO } from "@/content/siteData";

const FEATURES = [
  {
    title: "Fresh Coffee",
    description:
      "Carefully sourced beans roasted for balance and brewed fresh to order.",
    icon: (
      <svg className="h-7 w-7 text-[#152238]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 1v3M10 1v3M14 1v3" />
      </svg>
    ),
  },
  {
    title: "Homemade Pastries",
    description:
      "Flaky croissants, warm cinnamon rolls, and cakes baked fresh every morning.",
    icon: (
      <svg className="h-7 w-7 text-[#152238]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.5 0-8 3.1-8 7v2h16v-2c0-3.9-3.5-7-8-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v5a2 2 0 002 2h12a2 2 0 002-2v-5" />
      </svg>
    ),
  },
  {
    title: "Cozy Atmosphere",
    description:
      "A calm, welcoming space in Uttara to catch up, read, or unwind.",
    icon: (
      <svg className="h-7 w-7 text-[#152238]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero Section — Asymmetric Dark-Slate with 16:9 Overlapping Photo Card */}
      <section className="relative bg-[#152238] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium tracking-[0.2em] text-white/75 uppercase sm:text-base">
              Welcome to
            </p>
            <h1 className="mt-2 font-serif text-5xl font-bold leading-[1.06] tracking-tight text-[#E8B892] sm:text-6xl lg:text-7xl">
              {SITE_INFO.name}
            </h1>

            <p className="mt-5 font-serif text-xl italic text-[#E8B892]/90 sm:text-2xl">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
              Enjoy freshly brewed specialty coffee and homemade pastries in the
              heart of Uttara, Dhaka.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C07A48] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#C07A48]/25 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:text-[#152238] hover:shadow-xl active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Our Menu</span>
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C07A48] hover:bg-[#C07A48] hover:text-white hover:shadow-lg active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg
                  className="h-4 w-4 text-[#E8B892]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Visit Us</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:-mb-24">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15 lg:ml-auto lg:max-w-[460px]">
              <img
                src="/images/gallery/hero.jpeg"
                alt="Warmly lit coffee bar and espresso counter at Bengal Brews in Uttara, Dhaka"
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards (Option A: Photo-Top Cards without redundant icons) */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-6 lg:pt-32">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
            Crafted for Your Daily Ritual
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4A5568] sm:text-base">
            Every cup and pastry is prepared with care for a warm, unhurried
            experience in Uttara.
          </p>
        </div>

        <div className="space-y-6">
          {FEATURES.map((feature, idx) => {
            const images = [
              "/images/gallery/coffee-cup.jpeg",
              "/images/gallery/pastry.jpeg",
              "/images/gallery/interior.jpg",
            ];
            return (
              <div
                key={feature.title}
                className="group grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:border-[#C07A48]/60 hover:shadow-xl md:grid-cols-12"
              >
                <div
                  className={`aspect-square w-full overflow-hidden bg-[#152238]/5 md:col-span-4 ${
                    idx % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={images[idx]}
                    alt={feature.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`p-8 sm:p-10 md:col-span-8 ${
                    idx % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <h3 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
                    {feature.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5568] sm:text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Operating Hours & Location */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-[#152238]/15 bg-white shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-[#152238]/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-9 sm:p-12">
              <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
                Open Daily
              </h2>
              <p className="mt-3 text-base font-medium text-[#4A5568] sm:text-lg">
                {SITE_INFO.hours}
              </p>
            </div>
            <div className="p-9 sm:p-12">
              <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
                Uttara, Dhaka
              </h2>
              <p className="mt-3 text-base text-[#4A5568] sm:text-lg">
                {SITE_INFO.address}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 border-t border-[#152238]/10 bg-[#ECF0F1]/40 px-6 py-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#152238] bg-[#152238] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:text-[#152238] hover:shadow-lg active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#152238]"
            >
              Get Directions
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-xl border border-[#152238]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#152238] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#152238] hover:bg-[#152238] hover:text-white hover:shadow-lg active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#152238]"
            >
              Explore Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
