import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import MaillageList from "../components/MaillageList";
import Gallery from "../components/Gallery";

/**
 * Service / department page (e.g. /debouchage-canalisation-92-hauts-de-seine/).
 * Uses the same sectioned template as city pages, so we render content_html +
 * the maillage to all cities for this service.
 */
export default function ServicePage({ page }: { page: PageData }) {
  const heroTitle = page.h1 || page.title.replace(/\s*-\s*HPA.*$/i, "").replace(/\s*\|\s*HPA.*$/i, "").trim();
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Plombier certifié 7J/7"
        title={heroTitle}
        subtitle={page.intro || page.meta_description || undefined}
        showStats={false}
      />
      <ProseContent page={page} />
      <Gallery images={page.images} />
      <MaillageList html={page.maillage_html} />
      <CTASection />
    </>
  );
}
