import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import Gallery from "../components/Gallery";

/**
 * Service / department page. Hero shows the original title + meta description,
 * the body is rendered verbatim from content_html.
 */
export default function ServicePage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Plombier certifié 7J/7"
        title={page.title.replace(/\s*-\s*HPA.*$/i, "").replace(/\s*\|\s*HPA.*$/i, "").trim()}
        subtitle={page.meta_description || undefined}
        showStats={false}
      />
      <ProseContent page={page} />
      <Gallery images={page.images} />
      <CTASection />
    </>
  );
}
