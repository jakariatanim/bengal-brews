import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { GALLERY_IMAGES } from "@/content/siteData";

export const metadata: Metadata = {
  title: "Gallery — Bengal Brews",
  description: "A glimpse inside Bengal Brews — our coffee, pastries, and cozy space.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Inside Bengal Brews"
        title="Gallery"
        description="Fresh brews, warm pastries, and our cozy neighbourhood space in Uttara, Dhaka. Click any photo to view it up close."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <GalleryGrid
          images={[
            {
              src: "/images/gallery/iced-coffee.jpg",
              alt: "Iced Caramel Latte with Fresh Croissant at Bengal Brews",
            },
            ...GALLERY_IMAGES,
          ]}
        />
      </div>
    </main>
  );
}
