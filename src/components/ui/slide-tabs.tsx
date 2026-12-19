"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export interface NavTabItem {
  href: string;
  label: string;
}

export const SlideTabs = ({ items }: { items: NavTabItem[] }) => {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.href === pathname)
  );

  const highlightedIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <ul
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative flex w-fit items-center rounded-full border border-white/20 bg-white/10 p-1"
    >
      {items.map((item, i) => {
        const isHighlighted = highlightedIndex === i;
        return (
          <li
            key={item.href}
            onMouseEnter={() => setHoveredIndex(i)}
            className="relative block cursor-pointer"
          >
            {isHighlighted && (
              <motion.span
                layoutId="active-nav-pill"
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 32,
                }}
                className="pointer-events-none absolute inset-0 z-0 rounded-full bg-white shadow-sm"
              />
            )}
            <Link
              href={item.href}
              aria-current={activeIndex === i ? "page" : undefined}
              className={`relative z-10 block rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isHighlighted
                  ? "text-[#152238]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
