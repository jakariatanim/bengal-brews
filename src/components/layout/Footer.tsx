export default function Footer() {
  return (
    <footer className="bg-[#152238] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left">
        {/* Left: Brand & Tagline */}
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
          <img
            src="/images/logos/bengal-brews-white-transparent.svg"
            alt="Bengal Brews"
            loading="lazy"
            decoding="async"
            className="h-11 w-auto"
          />
          <div className="hidden h-8 w-px bg-white/20 sm:block" />
          <p className="text-sm leading-snug text-white/85">
            Freshly Brewed.
            <br />
            Warmly Served.
          </p>
        </div>

        {/* Right: Social Icon Buttons & Email */}
        <div className="flex flex-col items-center gap-2.5 md:items-end">
          <div className="flex items-center gap-3">
          <a
            href="https://www.facebook.com/JakariaAhmodTanim"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/jakaria_tanim"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4405F] hover:bg-[#E4405F] hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-black hover:text-white"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 py-3.5 text-center text-xs text-white/70">
        © 2026 Bengal Brews. All rights reserved.
      </div>
    </footer>
  );
}
