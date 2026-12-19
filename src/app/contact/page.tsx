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

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {/* Left: Contact Form */}
          <section className="flex h-full flex-col justify-between rounded-2xl border border-[#152238]/10 bg-white p-7 shadow-sm sm:p-8">
            <div>
              <h2 className="mb-5 font-serif text-2xl font-semibold text-[#152238]">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </section>

          {/* Right: Visit Bengal Brews + Photo + 2x2 Centered Info Boxes (no titles) */}
          <section className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#152238]/10 bg-white p-7 shadow-sm sm:p-8">
            <div>
              <h2 className="mb-5 font-serif text-2xl font-semibold text-[#152238]">
                Visit Bengal Brews
              </h2>
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#152238]">
                <img
                  src="/images/gallery/visit-cafe.jpeg"
                  alt="Cozy window-side table at Bengal Brews in Uttara, Dhaka"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="flex items-center justify-center rounded-xl border border-[#152238] bg-[#FDF8F3] p-4 text-center text-[#152238]">
                <p className="text-xs font-medium leading-relaxed sm:text-[13px]">
                  House #23, Road #23,
                  <br />
                  Sector 07, Uttara, Dhaka-1230
                </p>
              </div>

              <div className="flex items-center justify-center rounded-xl border border-[#152238] bg-[#FDF8F3] p-4 text-center text-[#152238]">
                <p className="text-xs font-medium leading-relaxed sm:text-[13px]">
                  Monday to Sunday
                  <br />
                  9:00 AM to 10:00 PM
                </p>
              </div>

              <div className="flex items-center justify-center rounded-xl border border-[#152238] bg-[#FDF8F3] p-4 text-center text-[#152238]">
                <p className="text-xs font-medium sm:text-[13px]">
                  {SITE_INFO.phone}
                </p>
              </div>

              <div className="flex items-center justify-center rounded-xl border border-[#152238] bg-[#FDF8F3] p-4 text-center text-[#152238]">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="break-all text-xs font-medium text-[#152238] underline hover:text-[#C07A48] sm:text-[13px]"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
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
