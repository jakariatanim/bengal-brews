import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { TEAM_MEMBERS } from "@/content/siteData";

export const metadata: Metadata = {
  title: "About Us — Bengal Brews",
  description: "Learn about our story, mission, and team at Bengal Brews in Uttara, Dhaka.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Craft & Community"
        title="About Bengal Brews"
        description="Thoughtfully roasted coffee and warm, homemade bakery classics in a quiet neighbourhood space in Uttara, Dhaka."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Story & Mission (Zig-Zag Alternating Rows matching Home) */}
        <div className="space-y-6">
          <section className="group grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:border-[#C07A48]/60 hover:shadow-xl md:grid-cols-12">
            <div className="aspect-square w-full overflow-hidden bg-[#152238]/5 md:col-span-4">
              <img
                src="/images/gallery/coffee-shop.jpg"
                alt="Bengal Brews coffee shop in Uttara"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8 text-center sm:p-10 md:col-span-8 md:text-left">
              <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
                Our Story
              </h2>
              {/* TODO(client): D-10 — Replace placeholder story with owner-approved copy. */}
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#4A5568] sm:text-xl md:mx-0">
                Bengal Brews began in Uttara with a simple idea: bring together
                thoughtfully roasted coffee and warm, homemade bakery classics in a
                quiet neighbourhood space. Every cup is brewed to order, and every
                pastry comes straight from our kitchen.
              </p>
            </div>
          </section>

          <section className="group grid grid-cols-1 items-center overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:border-[#C07A48]/60 hover:shadow-xl md:grid-cols-12">
            <div className="aspect-square w-full overflow-hidden bg-[#152238]/5 md:order-2 md:col-span-4">
              <img
                src="/images/gallery/coffee-beans.jpeg"
                alt="Freshly roasted coffee beans at Bengal Brews"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8 text-center sm:p-10 md:order-1 md:col-span-8 md:text-left">
              <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
                Our Mission
              </h2>
              {/* TODO(client): D-10 — Replace placeholder mission with owner-approved copy. */}
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#4A5568] sm:text-xl md:mx-0">
                We focus on honest ingredients, consistent craft, and genuine
                hospitality. Whether you stop by for a morning espresso or an
                evening slice of cake, we want Bengal Brews to feel like your
                favourite corner of Dhaka.
              </p>
            </div>
          </section>
        </div>

        {/* Team Section */}
        <section className="mt-16">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-[#152238] sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mt-2 text-sm font-medium tracking-widest text-[#C07A48] uppercase">
              The People Behind the Bar
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-2xl border border-[#152238]/20 bg-white shadow-md ring-1 ring-[#152238]/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="h-24 bg-[#152238]" />
                <div className="-mt-14 flex justify-center">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-28 w-28 rounded-full border-4 border-white object-cover object-top shadow-md transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 pt-4 text-center">
                  <h3 className="font-serif text-xl font-bold text-[#152238]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-widest text-[#C07A48] uppercase">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
