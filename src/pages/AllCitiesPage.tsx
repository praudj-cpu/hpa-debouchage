import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MapPin } from "lucide-react";
import pagesData from "../data/pages.json";
import type { PagesMap } from "../types";

const pages = pagesData as unknown as PagesMap;

/**
 * Directory listing every city × service page on the site (108 entries).
 * Used so visitors and crawlers can reach all 120 pages from the navigation.
 */
export default function AllCitiesPage() {
  const all = Object.values(pages);
  const canal = all.filter((p) => p.category === "city-canalisation");
  const wc = all.filter((p) => p.category === "city-wc");
  const evier = all.filter((p) => p.category === "city-evier");

  return (
    <>
      <Helmet>
        <title>Toutes nos villes d'intervention — HPA Débouchage</title>
        <meta
          name="description"
          content="Toutes les villes des Hauts-de-Seine (92) où HPA Débouchage intervient pour le débouchage canalisation, WC et évier. Trouvez votre ville."
        />
        <link rel="canonical" href="https://hpa-debouchage.fr/toutes-nos-villes/" />
      </Helmet>

      <section className="container-px pt-16 pb-8 max-w-5xl">
        <div className="pill mb-4">Directory</div>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-ink-900">
          Toutes nos villes d'intervention
        </h1>
        <p className="mt-4 text-lg text-ink-600 max-w-3xl">
          Nous intervenons dans toutes les villes des Hauts-de-Seine (92) pour
          le débouchage canalisation, débouchage WC et débouchage évier.
          Sélectionnez votre ville pour accéder à la page correspondante.
        </p>
      </section>

      <section className="container-px max-w-content grid lg:grid-cols-3 gap-10 my-12">
        <ServiceColumn title="Débouchage Canalisation" pages={canal} accent="brand" />
        <ServiceColumn title="Débouchage WC" pages={wc} accent="accent" />
        <ServiceColumn title="Débouchage Évier" pages={evier} accent="ink" />
      </section>
    </>
  );
}

function ServiceColumn({
  title,
  pages,
  accent,
}: {
  title: string;
  pages: { slug: string; route: string }[];
  accent: "brand" | "accent" | "ink";
}) {
  const items = pages
    .map((p) => ({ ...p, label: cityLabel(p.slug) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return (
    <div className="rounded-3xl bg-white ring-1 ring-ink-100 shadow-soft p-6">
      <h2 className="font-display text-xl font-bold text-ink-900 mb-5">{title}</h2>
      <ul className="space-y-1.5">
        {items.map((p) => (
          <li key={p.slug}>
            <Link
              to={p.route}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-700 transition"
            >
              <MapPin className="h-3.5 w-3.5 text-brand-500 shrink-0" />
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function cityLabel(slug: string): string {
  const m = slug.match(/^(?:debouchage-canalisation|debouchage-toilette-wc|debouchage-evier)-(.+)-(\d{5})$/);
  if (!m) return slug;
  const city = m[1]
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("-")
    .replace(/-d-/g, "-d'");
  return `${city} ${m[2]}`;
}
