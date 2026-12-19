import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#152238] via-[#152238] to-[#34495E] text-white">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#152238]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-[#FFFFFF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-18 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>
        </div>
      </div>

      {/* Bottom warm accent hairline */}
      <div className="h-1 w-full bg-gradient-to-r from-[#152238] via-[#FFFFFF] to-[#152238]/40" />
    </section>
  );
}
