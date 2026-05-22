import { Link } from "react-router-dom";
import type { PageData, PagesMap } from "../types";
import Seo from "../components/Seo";
import Hero from "../components/Hero";
import CTASection from "../components/CTASection";
import { MapPin } from "lucide-react";

interface Props {
  page: PageData;
  pages: PagesMap;
}

export default function DepartmentPage({ page, pages }: Props) {
  const cities = Object.values(pages).filter((p) => p.category === "city-canalisation");
  return (
    <>
      <Seo page={page} />
      <Hero
        eyebrow="Hauts-de-Seine — 92"
        title="Débouchage Canalisation dans tout le 92"
        subtitle="Nos plombiers experts interviennent dans toutes les villes des Hauts-de-Seine : devis gratuit, agréé assurance, intervention rapide 7j/7."
        showStats={false}
      />
      <section className="container-px max-w-5xl my-12">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-900 mb-6">
          Toutes nos villes d'intervention
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {cities.map((c) => {
            const m = c.slug.match(/^debouchage-canalisation-(.+)-(\d{5})$/);
            if (!m) return null;
            const name = m[1].split("-").map(s => s[0].toUpperCase() + s.slice(1)).join("-");
            return (
              <Link
                key={c.slug}
                to={c.route}
                className="group flex items-center gap-3 rounded-2xl ring-1 ring-ink-100 bg-white px-4 py-3 hover:bg-brand-50 hover:ring-brand-200 transition"
              >
                <MapPin className="h-4 w-4 text-brand-500" />
                <div>
                  <div className="font-semibold text-ink-900 group-hover:text-brand-700">{name}</div>
                  <div className="text-xs text-ink-500">{m[2]}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <CTASection />
    </>
  );
}
