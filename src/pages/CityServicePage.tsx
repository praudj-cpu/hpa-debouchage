import type { PageData } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import FeatureGrid from "../components/FeatureGrid";
import CTASection from "../components/CTASection";
import ProseContent from "../components/ProseContent";
import { MapPin, Phone } from "lucide-react";

/**
 * Page for a city-specific service (e.g. Debouchage Canalisation Nanterre 92000).
 * These pages were thin on the original site; we preserve the EXACT H1/H2/title/meta
 * and enrich the visual with hero, trust badges and CTA — without inventing copy.
 */
export default function CityServicePage({ page }: { page: PageData }) {
  const heroTitle = page.title.replace(/\s*,?\s*Agréé Assurance.*$/i, "").trim();
  const { service, city, zip } = parseCityServiceSlug(page.slug);

  return (
    <>
      <Seo page={page} />
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 to-white pt-12 pb-12 md:pt-20 md:pb-16">
        <div className="container-px">
          <div className="pill mb-4">
            <MapPin className="h-3.5 w-3.5" /> {city} {zip}
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight text-ink-900 max-w-3xl">
            {heroTitle}
          </h1>
          {page.meta_description && (
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-2xl">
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

      <section className="container-px my-12">
        <div className="rounded-3xl bg-ink-50 ring-1 ring-ink-100 p-8 md:p-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-900">
            Intervention {service} à {city}
          </h2>
          <p className="mt-3 text-ink-600 max-w-2xl">
            Nos plombiers experts en {service} interviennent rapidement à {city} ({zip}) et
            dans tout le département des Hauts-de-Seine (92). Devis gratuit, agréé assurance,
            disponible 7j/7 24h/24.
          </p>
        </div>
      </section>

      <FeatureGrid />
      <CTASection title={`Besoin d'un déboucheur à ${city} ?`} />
    </>
  );
}

function parseCityServiceSlug(slug: string): { service: string; city: string; zip: string } {
  // Examples:
  //   debouchage-canalisation-nanterre-92000
  //   debouchage-toilette-wc-saint-cloud-92210
  //   debouchage-evier-bois-colombes-92270
  const m = slug.match(/^(debouchage-(?:canalisation|toilette-wc|evier))-(.+)-(\d{5})$/);
  if (!m) return { service: "débouchage", city: slug, zip: "" };
  const serviceMap: Record<string, string> = {
    "debouchage-canalisation": "débouchage canalisation",
    "debouchage-toilette-wc": "débouchage WC",
    "debouchage-evier": "débouchage évier",
  };
  return {
    service: serviceMap[m[1]] || m[1],
    city: m[2]
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("-")
      .replace(/-d-/g, "-d'"),
    zip: m[3],
  };
}
