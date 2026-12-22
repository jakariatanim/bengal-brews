import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import PageHero from "@/components/ui/PageHero";
import { SITE_INFO } from "@/content/siteData";

export const metadata: Metadata = {
  title: "Contact Us — Bengal Brews",
  description: "Get in touch with Bengal Brews in Uttara, Dhaka, Bangladesh.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="We’d love to hear from you. Drop us a note or stop by for a freshly brewed cup in Uttara."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:space-y-8 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8">
          {/* Left on desktop, Second on mobile: Contact Form */}
          <section className="order-2 flex h-full flex-col justify-between rounded-2xl border border-[#152238]/10 bg-white p-5 shadow-sm sm:p-8 md:order-1">
            <div>
              <h2 className="mb-4 font-serif text-xl font-semibold text-[#152238] sm:mb-5 sm:text-2xl">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </section>

          {/* Right on desktop, First on mobile: Visit Bengal Brews */}
          <section className="order-1 flex h-full flex-col rounded-2xl border border-[#152238]/10 bg-white p-5 shadow-sm sm:p-8 md:order-2">
            <h2 className="mb-4 font-serif text-xl font-semibold text-[#152238] sm:mb-5 sm:text-2xl">
              Visit Bengal Brews
            </h2>

            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#152238]">
              <img
                src="/images/gallery/visit-cafe.jpeg"
                alt="Bengal Brews storefront in Uttara, Dhaka"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <ul className="mt-5 flex flex-1 flex-col justify-center divide-y divide-[#152238]/10 text-left sm:mt-6">
              <li className="flex items-start gap-3 py-3 text-sm font-medium leading-relaxed text-[#152238] sm:py-3.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#C07A48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>House #23, Road #23, Sector 07, Uttara, Dhaka-1230</span>
              </li>
              <li className="flex items-center gap-3 py-3 text-sm font-medium text-[#152238] sm:py-3.5">
                <svg className="h-4 w-4 shrink-0 text-[#C07A48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Monday to Sunday, 9:00 AM – 10:00 PM</span>
              </li>
              <li className="flex items-center gap-3 py-3 text-sm font-medium text-[#152238] sm:py-3.5">
                <svg className="h-4 w-4 shrink-0 text-[#C07A48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-all transition-colors hover:text-[#C07A48]"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3 py-3 text-sm font-medium text-[#152238] sm:py-3.5">
                <svg className="h-4 w-4 shrink-0 text-[#C07A48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a
                  href={`tel:${SITE_INFO.phone.replace(/[^\d+]/g, "")}`}
                  className="transition-colors hover:text-[#C07A48]"
                >
                  {SITE_INFO.phone}
                </a>
              </li>
            </ul>
          </section>
        </div>

        {/* Full-Width Map Below */}
        <section className="overflow-hidden rounded-2xl border border-[#152238]/10 bg-white p-4 shadow-sm sm:p-6">
          <div className="overflow-hidden rounded-xl border border-[#152238]/10">
            <iframe
              title="Bengal Brews Location Map"
              src="https://www.google.com/maps?q=Sector+07+Uttara+Dhaka+1230+Bangladesh&output=embed"
              className="h-72 w-full border-0 sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 flex justify-end">
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#152238] bg-white px-6 py-3 text-sm font-semibold text-[#152238] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#152238] hover:text-white hover:shadow-md active:scale-95"
            >
              Open in Google Maps
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
