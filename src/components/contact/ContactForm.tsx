"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      const successMsg = data.message ?? "Thank you! Your message has been sent.";
      setFeedback(successMsg);
      window.alert(successMsg);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4" noValidate>
      {/* Honeypot field for bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#152238]">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238]"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-[#152238]">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238]"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-[#152238]">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238]"
          placeholder="How can we help?"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#152238]">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-[#152238] focus:border-[#152238] focus:outline-none focus:ring-1 focus:ring-[#152238] sm:min-h-[140px]"
          placeholder="Write your message here..."
        />
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-lg px-4 py-3 text-sm font-medium ${
            status === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-xl border border-[#152238] bg-white px-6 py-3 text-sm font-semibold text-[#152238] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#152238] hover:text-white hover:shadow-md active:scale-95 disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
