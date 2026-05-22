import type { PageData, PagesMap } from "../types";
import Seo from "../components/Seo";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import MaillageList from "../components/MaillageList";
import SisterServices from "../components/SisterServices";
import { MapPin, Phone } from "lucide-react";

/**
 * Page for a city-specific service (e.g. Debouchage Canalisation Nanterre 92000).
 *
 * Renders verbatim:
 *  - the original WordPress H1 (from #section-banner)
 *  - the original WordPress meta description as subtitle
 *  - the FULL content_html from the WP sections
 *  - the maillage section (links to all sibling cities for same service)
 *  - the sister services (links to Canalisation/WC/Évier for the SAME city)
 */
export default function CityServicePage({
  page,
  pages,
}: {
  page: PageData;
  pages: PagesMap;
}) {
  const heroTitle = page.h1 || page.title.replace(/\s*,?\s*Agréé Assurance.*$/i, "").trim();
  const cityHint = parseCityHint(page.slug);

  return (
    <>
      <Seo page={page} />
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 to-white pt-12 pb-12 md:pt-20 md:pb-16">
        <div className="container-px">
          {cityHint && (
            <div className="pill mb-4">
              <MapPin className="h-3.5 w-3.5" /> {cityHint}
            </div>
          )}
          <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight text-ink-900 max-w-3xl">
            {heroTitle}
          </h1>
          {page.intro && (
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-3xl">
              {page.intro}
            </p>
          )}
          {!page.intro && page.meta_description && (
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-3xl">
              {page.meta_description}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+33667282828" className="btn-primary">
              <Phone className="h-4 w-4" /> 06.67.28.28.28
            </a>
            <a href="/contact/" className="btn-ghost">Demander un devis</a>
          </div>
        </div>
      </section>

      <ProseContent page={page} />

      <SisterServices slug={page.slug} pages={pages} />

      <MaillageList html={page.maillage_html} />

      <CTASection title="Besoin d'un déboucheur ? Appelez-nous." />
    </>
  );
}

function parseCityHint(slug: string): string | null {
  const m = slug.match(/^(debouchage-(?:canalisation|toilette-wc|evier))-(.+)-(\d{5})$/);
  if (!m) return null;
  const city = m[2]
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("-")
    .replace(/-d-/g, "-d'");
  return `${city} ${m[3]}`;
}
