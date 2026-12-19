import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import MenuExplorer from "@/components/menu/MenuExplorer";

export const metadata: Metadata = {
  title: "Menu — Bengal Brews",
  description: "Explore our freshly brewed coffee, tea, and homemade pastries in BDT.",
};

export default function MenuPage() {
  return (
    <main>
      <PageHero
        eyebrow="Freshly Brewed & Baked"
        title="Our Menu"
        description="Freshly brewed coffee and homemade pastries, served daily in Uttara."
      />
      <MenuExplorer />
    </main>
  );
}
