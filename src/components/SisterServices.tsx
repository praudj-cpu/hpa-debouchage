import { Link } from "react-router-dom";
import type { PagesMap } from "../types";
import { Droplets, Bath, ChefHat } from "lucide-react";

/**
 * For a given city slug (e.g. "debouchage-canalisation-nanterre-92000"), renders
 * 3 buttons to all 3 services for THE SAME CITY:
 *   - Débouchage Canalisation [Ville]
 *   - Débouchage WC [Ville]
 *   - Débouchage Évier [Ville]
 * The current service is highlighted as "active" and not linkable.
 */
export default function SisterServices({
  slug,
  pages,
}: {
  slug: string;
  pages: PagesMap;
}) {
  const parsed = parseCitySlug(slug);
  if (!parsed) return null;
  const { citySlug, zip, currentService } = parsed;

  const candidates = [
    { key: "canalisation", label: "Débouchage Canalisation", icon: <Droplets className="h-5 w-5" /> },
    { key: "wc", label: "Débouchage WC", icon: <Bath className="h-5 w-5" /> },
    { key: "evier", label: "Débouchage Évier", icon: <ChefHat className="h-5 w-5" /> },
  ] as const;

  const cityName = citySlug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("-")
    .replace(/-d-/g, "-d'");

  return (
    <section className="container-px max-w-content my-12">
      <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-900 mb-6">
        Nos autres services à {cityName}
      </h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {candidates.map((c) => {
          const targetSlug = serviceSlug(c.key, citySlug, zip);
          const target = pages[targetSlug];
          const active = c.key === currentService;
          if (!target) return null;
          if (active) {
            return (
              <div
                key={c.key}
                className="rounded-2xl bg-brand-50 ring-1 ring-brand-200 p-5 text-brand-700 flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-brand-600 text-white grid place-items-center">
                  {c.icon}
                </span>
                <div>
                  <div className="font-semibold">{c.label} {cityName}</div>
                  <div className="text-xs text-brand-600">Page courante</div>
                </div>
              </div>
            );
          }
          return (
            <Link
              key={c.key}
              to={target.route}
              className="group rounded-2xl bg-white ring-1 ring-ink-100 hover:ring-brand-300 hover:bg-brand-50/40 shadow-soft p-5 transition flex items-center gap-3"
            >
              <span className="w-10 h-10 rounded-xl bg-ink-50 group-hover:bg-brand-600 group-hover:text-white text-brand-600 grid place-items-center transition">
                {c.icon}
              </span>
              <div>
                <div className="font-semibold text-ink-900 group-hover:text-brand-700">
                  {c.label} {cityName}
                </div>
                <div className="text-xs text-ink-500">{zip}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function parseCitySlug(slug: string): { citySlug: string; zip: string; currentService: "canalisation" | "wc" | "evier" } | null {
  let m = slug.match(/^debouchage-canalisation-(.+)-(\d{5})$/);
  if (m && !slug.endsWith("hauts-de-seine")) return { citySlug: m[1], zip: m[2], currentService: "canalisation" };
  m = slug.match(/^debouchage-toilette-wc-(.+)-(\d{5})$/);
  if (m && !slug.endsWith("hauts-de-seine")) return { citySlug: m[1], zip: m[2], currentService: "wc" };
  m = slug.match(/^debouchage-evier-(.+)-(\d{5})$/);
  if (m && !slug.endsWith("hauts-de-seine")) return { citySlug: m[1], zip: m[2], currentService: "evier" };
  return null;
}

function serviceSlug(svc: "canalisation" | "wc" | "evier", city: string, zip: string) {
  const prefix = svc === "canalisation" ? "debouchage-canalisation"
              : svc === "wc"          ? "debouchage-toilette-wc"
              :                         "debouchage-evier";
  return `${prefix}-${city}-${zip}`;
}
