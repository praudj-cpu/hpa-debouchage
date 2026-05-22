import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import Gallery from "../components/Gallery";

export default function HomePage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Disponible 7J/7 — 24h/24"
        title="Le Spécialiste en Débouchage & Canalisation en Île-de-France"
        subtitle="Plus de 5000 clients satisfaits. Débouchage, curage et pompage dans la journée. Nous intervenons en moins d'une heure."
      />
      <FeatureGrid />
      <ProseContent page={page} />
      <Gallery images={page.images} />
      <CTASection />
    </>
  );
}
