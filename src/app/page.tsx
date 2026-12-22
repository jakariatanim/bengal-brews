import Link from "next/link";
import { SITE_INFO } from "@/content/siteData";
import { getApprovedReviewsAsync, getHomeReviewsAsync } from "@/lib/d1Adapter";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewAvatar } from "@/components/reviews/ReviewAvatar";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export const dynamic = "force-dynamic";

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

export default async function HomePage() {
  const approvedReviews = await getApprovedReviewsAsync();
  const homeReviews = await getHomeReviewsAsync();
  const avgRating =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, r) => sum + Number(r.rating), 0) /
        approvedReviews.length
      : 0;

  const ratingBars = [
    { label: "5 ★", match: (r: number) => r >= 5 },
    { label: "4.5 ★", match: (r: number) => r >= 4.5 && r < 5 },
    { label: "4 ★", match: (r: number) => r >= 4 && r < 4.5 },
  ].map((b) => {
    const count = approvedReviews.filter((rev) => b.match(Number(rev.rating))).length;
    const pct =
      approvedReviews.length > 0
        ? Math.round((count / approvedReviews.length) * 100)
        : 0;
    return { label: b.label, pct };
  });

  return (
    <main>
      {/* Hero Section — Asymmetric Dark-Slate with 16:9 Overlapping Photo Card */}
      <section className="relative bg-[#152238] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-20">
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="text-sm font-medium tracking-[0.2em] text-white/75 uppercase sm:text-base">
              Welcome to
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#E8B892] sm:text-5xl lg:text-7xl">
              {SITE_INFO.name}
            </h1>

            <p className="mt-3 font-serif text-lg italic text-[#E8B892]/90 sm:mt-4 sm:text-xl lg:text-2xl">
              {SITE_INFO.tagline}
            </p>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-white/85 sm:mt-3 sm:text-base lg:mx-0 lg:text-lg">
              Enjoy freshly brewed specialty coffee and homemade pastries in the
              heart of Uttara, Dhaka.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#9E5E32] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#9E5E32]/25 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:text-[#152238] hover:shadow-xl active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
                loading="eager"
                fetchPriority="high"
                decoding="async"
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
              <RevealOnScroll key={feature.title} delay={idx * 0.06}>
              <div
                className="group grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:border-[#C07A48]/60 hover:shadow-xl active:scale-[0.99] md:grid-cols-12"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden bg-[#152238]/5 md:col-span-4 md:aspect-square ${
                    idx % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <img
                    src={images[idx]}
                    alt={feature.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`p-6 text-center sm:p-10 md:col-span-8 md:text-left ${
                    idx % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <h3 className="font-serif text-2xl font-bold text-[#152238] sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4A5568] sm:text-base md:mx-0">
                    {feature.description}
                  </p>
                </div>
              </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Customer Reviews (Option 2 — Clean White Band with Soft Cards) */}
      <section className="border-y border-[#152238]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
            What Our Guests Say
          </h2>
          <p className="mt-3 text-base text-[#4A5568]">
            Real moments shared over fresh coffee and warm pastries.
          </p>
        </div>

        {approvedReviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#152238]/20 bg-white p-10 text-center">
            <p className="text-sm text-[#4A5568] sm:text-base">
              Customer reviews will appear here once approved in the Admin
              Dashboard.
            </p>
          </div>
        ) : (
          <RevealOnScroll>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Rating Summary Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#152238]/12 bg-[#F8FAFB] p-8 shadow-sm lg:col-span-4">
              <div>
                <div className="text-center lg:text-left">
                  <p className="text-xs font-semibold tracking-widest text-[#C07A48] uppercase">
                    Overall Rating
                  </p>
                  <div className="mt-3 flex items-baseline justify-center gap-2 lg:justify-start">
                    <span className="font-sans text-5xl font-bold tracking-tight tabular-nums text-[#152238]">
                      {avgRating.toFixed(1)}
                    </span>
                    <span className="text-lg text-[#4A5568]">/ 5.0</span>
                  </div>
                  <div className="mt-2.5 flex justify-center lg:justify-start">
                    <StarRating rating={avgRating} sizeClass="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#152238]/10 pt-5 text-xs text-[#4A5568]">
                  {ratingBars.map((bar) => (
                    <div key={bar.label} className="flex items-center gap-3">
                      <span className="w-10 font-medium text-[#152238]">
                        {bar.label}
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E2E8EC]">
                        <div
                          className="h-full rounded-full bg-[#C07A48] transition-all duration-300"
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-2.5 pt-4">
                <Link
                  href="/reviews"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#152238] bg-[#152238] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#152238] active:scale-95"
                >
                  <span>See All Reviews</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
                <Link
                  href="/reviews#write-review"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C07A48] bg-white px-6 py-2.5 text-sm font-semibold text-[#C07A48] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C07A48] hover:text-white active:scale-95"
                >
                  <span>Write a Review</span>
                </Link>
              </div>
            </div>

            {/* Right Stacked Review Cards (Admin-selected Home reviews) */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-8">
              {homeReviews.length === 0 ? (
                <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-[#152238]/20 bg-[#F8FAFB] p-8 text-center">
                  <p className="text-sm text-[#4A5568]">
                    Select approved reviews to show on the Home page from the
                    Admin Dashboard.
                  </p>
                </div>
              ) : (
                homeReviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-1 flex-col justify-center rounded-2xl border border-[#152238]/12 bg-[#F8FAFB] p-6 shadow-sm transition-all duration-200 hover:border-[#C07A48]/50 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <ReviewAvatar
                        src={review.author_image}
                        name={review.author_name}
                        sizeClass="h-12 w-12 text-sm sm:h-14 sm:w-14 sm:text-base"
                      />
                      <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#152238]">
                          {review.author_name}
                        </h3>
                        <StarRating
                          rating={Number(review.rating)}
                          sizeClass="h-4 w-4"
                          showValue
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
                      {review.comment}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
          </RevealOnScroll>
        )}
        </div>
      </section>

      {/* Operating Hours & Location */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6">
        <RevealOnScroll>
        <div className="overflow-hidden rounded-2xl border border-[#152238]/15 bg-white shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-[#152238]/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-6 text-center sm:p-8 md:text-left">
              <h2 className="font-serif text-lg font-bold text-[#152238] sm:text-xl">
                Open Daily
              </h2>
              <p className="mt-1.5 text-sm font-normal text-[#4A5568]">
                {SITE_INFO.hours}
              </p>
            </div>
            <div className="p-6 text-center sm:p-8 md:text-left">
              <h2 className="font-serif text-lg font-bold text-[#152238] sm:text-xl">
                Uttara, Dhaka
              </h2>
              <p className="mt-1.5 text-sm font-normal text-[#4A5568]">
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
        </RevealOnScroll>
      </section>
    </main>
  );
}
