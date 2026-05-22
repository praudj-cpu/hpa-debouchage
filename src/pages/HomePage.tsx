import type { PageData, PagesMap } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import Gallery from "../components/Gallery";
import MaillageList from "../components/MaillageList";

/**
 * Home page — original WordPress body verbatim + maillage to all canalisation cities.
 */
export default function HomePage({
  page,
  pages,
}: {
  page: PageData;
  pages: PagesMap;
}) {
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
      <MaillageList service="canalisation" pages={pages} />
      <CTASection />
    </>
  );
}
