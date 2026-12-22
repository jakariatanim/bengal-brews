"use client";

import React, { useState } from "react";

interface ReviewAvatarProps {
  src?: string;
  name: string;
  sizeClass?: string;
}

export function ReviewAvatar({
  src,
  name,
  sizeClass = "h-14 w-14 text-base",
}: ReviewAvatarProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || "G";

  if (!src || failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#152238] font-semibold text-white ${sizeClass}`}
        aria-hidden="true"
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`shrink-0 rounded-full border border-[#152238]/15 object-cover object-top ${sizeClass}`}
    />
  );
}
