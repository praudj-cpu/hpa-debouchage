import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import Gallery from "../components/Gallery";

export default function ServicePage({ page }: { page: PageData }) {
  // Derive a hero title from page.title (cleaned)
  const heroTitle = cleanHeroTitle(page.title);
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Plombier certifié 7J/7"
        title={heroTitle}
        subtitle={page.meta_description || undefined}
      />
      <ProseContent page={page} />
      <FeatureGrid />
      <Gallery images={page.images} />
      <CTASection />
    </>
  );
}

function cleanHeroTitle(t: string): string {
  // Strip site suffix
  return t.replace(/\s*-\s*HPA.*$/i, "").replace(/\s*\|\s*HPA.*$/i, "").trim();
}
