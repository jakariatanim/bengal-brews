"use client";

import React, { useState } from "react";
import { formatBDT, MENU_DRINKS, MENU_PASTRIES } from "@/content/siteData";

type CategoryFilter = "all" | "drinks" | "pastries";

function MenuCard({
  item,
}: {
  item: { name: string; price: number; description: string; image: string };
}) {
  return (
    <div className="group flex flex-col rounded-2xl border border-[#152238]/20 bg-white p-4 shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C07A48]/60 hover:shadow-xl">
      <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#ECF0F1]">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col items-center justify-between pt-4 pb-1 text-center">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#152238]">
            {item.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
            {item.description}
          </p>
        </div>
        <span className="mt-3 inline-block rounded-full bg-[#152238] px-4 py-1 text-sm font-bold text-white">
          {formatBDT(item.price)}
        </span>
      </div>
    </div>
  );
}

export default function MenuExplorer() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const totalCount = MENU_DRINKS.length + MENU_PASTRIES.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(
          [
            ["all", "All"],
            ["drinks", "Drinks"],
            ["pastries", "Pastries"],
          ] as const
        ).map(([key, label]) => {
          const isActive = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`inline-flex items-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                isActive
                  ? "bg-[#152238] text-white shadow-md"
                  : "border border-[#152238]/20 bg-white text-[#152238] shadow-sm hover:border-[#C07A48]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Drinks */}
      {(filter === "all" || filter === "drinks") && (
        <section id="drinks" className="mt-10 scroll-mt-24">
          <div className="flex items-center justify-between border-b border-[#152238]/15 pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#152238] sm:text-3xl">
              Drinks
            </h2>
            <span className="text-xs font-semibold tracking-wider text-[#C07A48] uppercase">
              Espresso &amp; Tea
            </span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {MENU_DRINKS.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Pastries */}
      {(filter === "all" || filter === "pastries") && (
        <section id="pastries" className="mt-14 scroll-mt-24">
          <div className="flex items-center justify-between border-b border-[#152238]/15 pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#152238] sm:text-3xl">
              Pastries
            </h2>
            <span className="text-xs font-semibold tracking-wider text-[#C07A48] uppercase">
              Freshly Baked Daily
            </span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {MENU_PASTRIES.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
