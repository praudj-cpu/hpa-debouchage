import { Link } from "react-router-dom";
import type { PagesMap } from "../types";
import { MapPin } from "lucide-react";

interface MaillageListProps {
  /** Slug of the current page (so we can highlight it / exclude it if needed). */
  currentSlug?: string;
  /**
   * Which service to list. If omitted, derived from the current slug:
   *  - debouchage-canalisation-... → "canalisation"
   *  - debouchage-toilette-wc-...  → "wc"
   *  - debouchage-evier-...        → "evier"
   */
  service?: "canalisation" | "wc" | "evier";
  /** All site pages (we always pass this from the parent). */
  pages: PagesMap;
  /** Custom title; defaults to "Toutes nos villes d'intervention". */
  title?: string;
}

/**
 * Renders an EXHAUSTIVE list of ALL cities for a given service.
 * Replaces the WP scrape that only had 23 cities (paginated archive).
 * Highlights the current city (if any) and excludes nothing — visitor sees the full directory.
 */
export default function MaillageList({
  currentSlug,
  service,
  pages,
  title,
}: MaillageListProps) {
  const svc = service ?? deriveService(currentSlug);
  if (!svc) return null;

  const categoryByService = {
    canalisation: "city-canalisation",
    wc: "city-wc",
    evier: "city-evier",
  } as const;

  const labelByService = {
    canalisation: "Débouchage Canalisation",
    wc: "Débouchage WC",
    evier: "Débouchage Évier",
  } as const;

  const items = Object.values(pages)
    .filter((p) => p.category === categoryByService[svc])
    .map((p) => ({ ...p, _label: cityLabel(p.slug) }))
    .sort((a, b) => a._label.localeCompare(b._label));

  if (items.length === 0) return null;

  const computedTitle =
    title ?? `${labelByService[svc]} dans toutes les villes du 92 (Hauts-de-Seine)`;

  return (
    <section className="container-px max-w-content my-16 md:my-20">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-900 mb-6 text-center">
        {computedTitle}
      </h2>
      <p className="text-center text-ink-500 text-sm mb-8">
        {items.length} villes desservies — sélectionnez la vôtre
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0">
        {items.map((p) => {
          const isCurrent = p.slug === currentSlug;
          if (isCurrent) {
            return (
              <li key={p.slug}>
                <div className="flex items-center gap-2 rounded-2xl bg-brand-50 ring-1 ring-brand-200 px-4 py-3 text-sm text-brand-700 font-semibold">
                  <MapPin className="h-4 w-4 text-brand-600 shrink-0" />
                  <span>{labelByService[svc]} {p._label}</span>
                  <span className="ml-auto text-[10px] uppercase tracking-wider text-brand-600">
                    Vous êtes ici
                  </span>
                </div>
              </li>
            );
          }
          return (
            <li key={p.slug}>
              <Link
                to={p.route}
                className="flex items-center gap-2 rounded-2xl bg-white ring-1 ring-ink-100 px-4 py-3 text-sm text-ink-700 shadow-soft hover:ring-brand-300 hover:bg-brand-50/40 hover:text-brand-700 transition"
              >
                <span className="text-brand-500 font-bold">›</span>
                <span>{labelByService[svc]} {p._label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function deriveService(slug?: string): "canalisation" | "wc" | "evier" | null {
  if (!slug) return null;
  if (slug.startsWith("debouchage-canalisation-")) return "canalisation";
  if (slug.startsWith("debouchage-toilette-wc-")) return "wc";
  if (slug.startsWith("debouchage-evier-")) return "evier";
  return null;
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
