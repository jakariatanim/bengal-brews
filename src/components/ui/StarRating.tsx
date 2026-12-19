import React from "react";

interface StarRatingProps {
  rating: number;
  sizeClass?: string;
  showValue?: boolean;
  darkBg?: boolean;
}

export function StarRating({
  rating,
  sizeClass = "h-4 w-4",
  showValue = false,
  darkBg = false,
}: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, rating));
  const starPath =
    "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.374 2.45a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.45a1 1 0 00-1.175 0l-3.374 2.45c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.95-.69l1.29-3.967z";

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${clamped} out of 5 stars`}
    >
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFull = clamped >= star;
          const isHalf = !isFull && clamped >= star - 0.5;
          const gradId = `half-star-${star}-${String(clamped).replace(".", "_")}-${darkBg ? "d" : "l"}`;

          if (isHalf) {
            return (
              <svg
                key={star}
                className={sizeClass}
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="50%" stopColor="#C07A48" />
                    <stop
                      offset="50%"
                      stopColor={darkBg ? "rgba(255,255,255,0.22)" : "rgba(21,34,56,0.15)"}
                    />
                  </linearGradient>
                </defs>
                <path fill={`url(#${gradId})`} d={starPath} />
              </svg>
            );
          }

          return (
            <svg
              key={star}
              className={`${sizeClass} ${
                isFull
                  ? "text-[#C07A48]"
                  : darkBg
                  ? "text-white/25"
                  : "text-[#152238]/15"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d={starPath} />
            </svg>
          );
        })}
      </div>
      {showValue && (
        <span
          className={`ml-1 text-xs font-semibold ${
            darkBg ? "text-white/85" : "text-[#152238]"
          }`}
        >
          {clamped.toFixed(1)}
        </span>
      )}
    </div>
  );
}
