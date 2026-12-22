"use client";

import { useState, useEffect, useCallback } from "react";

export interface GalleryImageItem {
  src: string;
  alt: string;
}

export default function GalleryGrid({ images }: { images: GalleryImageItem[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {images.map((img, idx) => {
          const isFeatured = idx === 0;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl bg-[#152238] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#152238] ${
                isFeatured ? "aspect-[16/9] md:col-span-2" : "aspect-square"
              }`}
              aria-label={`View larger image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="hidden items-end bg-gradient-to-t from-[#152238]/80 via-[#152238]/30 to-transparent px-5 pt-8 pb-4 opacity-0 transition-opacity duration-300 md:absolute md:inset-x-0 md:bottom-0 md:flex md:group-hover:opacity-100">
                <p className="line-clamp-2 font-sans text-sm font-medium tracking-wide text-white/95">
                  {img.alt}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#152238]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#152238] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#152238]/95 text-white shadow-md transition-colors hover:bg-white hover:text-[#152238] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex max-h-[75vh] items-center justify-center bg-black/30">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-3.5 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/90">{selectedImage.alt}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
