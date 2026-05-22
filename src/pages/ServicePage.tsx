import type { PageData, PagesMap } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import MaillageList from "../components/MaillageList";
import Gallery from "../components/Gallery";

/**
 * Service or department-service page. Renders the WP content + the 36-city maillage
 * for the matching service.
 */
export default function ServicePage({
  page,
  pages,
}: {
  page: PageData;
  pages: PagesMap;
}) {
  const heroTitle = page.h1 || page.title.replace(/\s*-\s*HPA.*$/i, "").replace(/\s*\|\s*HPA.*$/i, "").trim();
  const service = deriveServiceFromCategory(page.category);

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
      {service && <MaillageList service={service} pages={pages} />}
      <CTASection />
    </>
  );
}

function deriveServiceFromCategory(cat: string): "canalisation" | "wc" | "evier" | null {
  if (cat === "service-canalisation-dept") return "canalisation";
  if (cat === "service-wc" || cat === "service-wc-dept") return "wc";
  if (cat === "service-evier" || cat === "service-evier-dept") return "evier";
  return null;
}
