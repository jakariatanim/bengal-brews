import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { SITE_INFO } from "@/content/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy — Bengal Brews",
  description: "Privacy Policy for Bengal Brews.",
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How Bengal Brews handles and protects the information you share with us."
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-[#152238]/10 bg-white p-7 shadow-sm sm:p-10">
          <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
            At {SITE_INFO.name}, we respect your privacy. When you submit a
            message through our contact form or leave a review, we collect only
            the information you provide (such as your name, email address, and
            message) so we can respond to your inquiry.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            We do not sell or share your personal information with third parties.
            For any questions regarding your data, please contact us at{" "}
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="font-semibold text-[#152238] underline hover:text-[#152238]"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
