"use client";

import React, { useState } from "react";

export function ReviewForm() {
  const [authorName, setAuthorName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [useGravatar, setUseGravatar] = useState<boolean>(true);
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setPhoto(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    } else {
      setPhotoPreview("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("author_name", authorName);
      formData.append("email", email);
      formData.append("rating", String(rating));
      formData.append("comment", comment);
      formData.append("use_gravatar", String(useGravatar));
      formData.append("website", website);
      if (photo) {
        formData.append("photo", photo);
      }

      const res = await fetch("/api/reviews", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to submit review.");
        return;
      }

      setSuccess(
        data.message ??
          "Thank you! Your review has been submitted and is pending admin approval."
      );
      setAuthorName("");
      setEmail("");
      setRating(5);
      setComment("");
      setPhoto(null);
      setPhotoPreview("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#152238]/15 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot field for bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="review-website">Website</label>
        <input
          id="review-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-widest text-[#C07A48] uppercase">
          Share Your Experience
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#152238] sm:text-3xl">
          Write a Review
        </h2>
        <p className="mt-1.5 text-sm text-[#4A5568]">
          Your review will appear on Bengal Brews once approved by our team.
        </p>
      </div>

      {success && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          {success}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="review-name"
            className="block text-sm font-semibold text-[#152238]"
          >
            Your Name <span className="text-[#C07A48]">*</span>
          </label>
          <input
            id="review-name"
            type="text"
            required
            maxLength={80}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="e.g. Ayesha Rahman"
            className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238] placeholder:text-[#4A5568]/60 focus:border-[#152238] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#152238]/15"
          />
        </div>

        <div>
          <label
            htmlFor="review-email"
            className="block text-sm font-semibold text-[#152238]"
          >
            Email <span className="text-xs font-normal text-[#4A5568]">(optional, never shown publicly)</span>
          </label>
          <input
            id="review-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-2.5 text-sm text-[#152238] placeholder:text-[#4A5568]/60 focus:border-[#152238] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#152238]/15"
          />
        </div>
      </div>

      {/* Rating selector (supports half-stars: 1 to 5 in 0.5 steps) */}
      <div className="mt-5">
        <span className="block text-sm font-semibold text-[#152238]">
          Rating <span className="text-[#C07A48]">*</span>
        </span>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {[5, 4.5, 4, 3.5, 3, 2, 1].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setRating(val)}
              className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                rating === val
                  ? "border-[#C07A48] bg-[#C07A48] text-white shadow-sm"
                  : "border-[#152238]/20 bg-white text-[#152238] hover:border-[#C07A48]/60"
              }`}
            >
              <span>{val.toFixed(val % 1 === 0 ? 0 : 1)}</span>
              <span aria-hidden="true">★</span>
            </button>
          ))}
        </div>
      </div>

      {/* Review text */}
      <div className="mt-5">
        <label
          htmlFor="review-comment"
          className="block text-sm font-semibold text-[#152238]"
        >
          Your Review <span className="text-[#C07A48]">*</span>
        </label>
        <textarea
          id="review-comment"
          required
          minLength={10}
          maxLength={600}
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tell us about your favourite coffee, pastry, or experience at Bengal Brews..."
          className="mt-1.5 w-full rounded-xl border border-[#152238]/20 bg-[#ECF0F1]/40 px-4 py-3 text-sm text-[#152238] placeholder:text-[#4A5568]/60 focus:border-[#152238] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#152238]/15"
        />
      </div>

      {/* Optional photo upload or Gravatar email profile picture */}
      <div className="mt-5 rounded-xl border border-[#152238]/10 bg-[#ECF0F1]/35 p-4">
        <p className="text-sm font-semibold text-[#152238]">
          Profile Photo <span className="text-xs font-normal text-[#4A5568]">(optional)</span>
        </p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {photoPreview && (
              <img
                src={photoPreview}
                alt="Preview"
                className="h-11 w-11 rounded-full border border-[#152238]/15 object-cover"
              />
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              className="text-xs text-[#4A5568] file:mr-3 file:rounded-lg file:border-0 file:bg-[#152238] file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#C07A48]"
            />
          </div>
          {!photo && (
            <label className="inline-flex items-center gap-2 text-xs text-[#4A5568]">
              <input
                type="checkbox"
                checked={useGravatar}
                onChange={(e) => setUseGravatar(e.target.checked)}
                className="h-4 w-4 rounded border-[#152238]/30 text-[#152238] focus:ring-[#152238]"
              />
              <span>Use email profile picture (Gravatar) if available</span>
            </label>
          )}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl border border-[#152238] bg-[#152238] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#152238] active:scale-95 disabled:opacity-60"
        >
          <span>{submitting ? "Submitting..." : "Submit Review"}</span>
        </button>
      </div>
    </form>
  );
}
