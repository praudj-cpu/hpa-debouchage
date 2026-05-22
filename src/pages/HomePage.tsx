import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import Gallery from "../components/Gallery";

/**
 * Home page — hero is decorative (kept short, brand-only) and the body is the
 * full WordPress copy injected verbatim by ProseContent.
 */
export default function HomePage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Disponible 7J/7 — 24h/24"
        title="Le Spécialiste en Débouchage & Canalisation en Île-de-France"
        subtitle={page.meta_description}
      />
      <ProseContent page={page} />
      <Gallery images={page.images} />
      <CTASection />
    </>
  );
}
