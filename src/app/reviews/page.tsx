import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { getApprovedReviewsAsync } from "@/lib/d1Adapter";
import { StarRating } from "@/components/ui/StarRating";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewAvatar } from "@/components/reviews/ReviewAvatar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customer Reviews — Bengal Brews",
  description:
    "Read what our guests say about the coffee, pastries, and atmosphere at Bengal Brews in Uttara, Dhaka.",
};

export default async function ReviewsPage() {
  const reviews = await getApprovedReviewsAsync();
  const avg =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
      : 0;

  return (
    <main>
      <PageHero
        eyebrow="Guest Feedback"
        title="Customer Reviews"
        description="Honest thoughts from coffee lovers who visit Bengal Brews in Uttara, Dhaka."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Summary Bar (no review count text) */}
        <div className="mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#152238]/15 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#152238] font-sans text-2xl font-bold tabular-nums text-white">
              {avg.toFixed(1)}
            </div>
            <div>
              <StarRating rating={avg} sizeClass="h-5 w-5" />
              <p className="mt-1.5 text-sm font-medium text-[#4A5568]">
                Overall Guest Rating
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#write-review"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C07A48] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#152238]"
            >
              <span>Write a Review</span>
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-[#152238]/25 bg-[#ECF0F1] px-5 py-2.5 text-sm font-semibold text-[#152238] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#152238] hover:bg-[#152238] hover:text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 17l-5-5m0 0l5-5m-5 5h12"
                />
              </svg>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        {/* All Approved Reviews Grid */}
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#152238]/20 bg-white p-12 text-center">
            <p className="text-base text-[#4A5568]">
              No approved reviews yet. Be the first to share your experience!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#152238]/15 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C07A48]/50 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <StarRating
                      rating={Number(review.rating)}
                      sizeClass="h-4 w-4"
                      showValue
                    />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
                    {review.comment}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#152238]/10 pt-4">
                  <ReviewAvatar
                    src={review.author_image}
                    name={review.author_name}
                    sizeClass="h-11 w-11 text-sm"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#152238]">
                      {review.author_name}
                    </p>
                    <p className="text-xs text-[#4A5568]">Verified Guest</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Review Submission Form */}
        <div id="write-review" className="mt-16 scroll-mt-24">
          <ReviewForm />
        </div>
      </section>
    </main>
  );
}
