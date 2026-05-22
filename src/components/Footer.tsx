import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import pagesData from "../data/pages.json";
import type { PagesMap } from "../types";

const pages = pagesData as unknown as PagesMap;

/**
 * Footer that lists EVERY page of the site:
 *  - Quick links (home, contact, legal)
 *  - All 36 cities for Débouchage Canalisation
 *  - All 36 cities for Débouchage WC
 *  - All 36 cities for Débouchage Évier
 *  - Department service pages, jobs, etc.
 */
export default function Footer() {
  const all = Object.values(pages);
  const canalCities = all.filter((p) => p.category === "city-canalisation");
  const wcCities = all.filter((p) => p.category === "city-wc");
  const evierCities = all.filter((p) => p.category === "city-evier");

  return (
    <footer className="bg-ink-900 text-ink-200 mt-24">
      <div className="container-px py-16">
        {/* Top row: brand + contact */}
        <div className="grid gap-12 md:grid-cols-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 grid place-items-center text-white font-bold">
                H
              </div>
              <div className="font-display font-bold text-white text-lg">HPA Débouchage</div>
            </div>
            <p className="text-sm text-ink-400 leading-relaxed">
              L'expert débouchage canalisation, curage et pompage. Intervention
              rapide 7j/7, 24h/24 en Île-de-France.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Débouchage Canalisation</Link></li>
              <li><Link to="/debouchage-wc/" className="hover:text-white">Débouchage WC</Link></li>
              <li><Link to="/debouchage-evier/" className="hover:text-white">Débouchage Évier</Link></li>
              <li><Link to="/debouchage-canalisation-92-hauts-de-seine/" className="hover:text-white">Canalisation 92</Link></li>
              <li><Link to="/debouchage-toilette-wc-92-hauts-de-seine/" className="hover:text-white">WC 92</Link></li>
              <li><Link to="/debouchage-evier-92-hauts-de-seine/" className="hover:text-white">Évier 92</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
                <a href="tel:+33667282828" className="hover:text-white">06.67.28.28.28</a>
              </li>
              <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
                <a href="mailto:contacthpaplus@gmail.com" className="hover:text-white">contacthpaplus@gmail.com</a>
              </li>
              <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
                <span>53 Rue des Suisses<br />92000 Nanterre</span>
              </li>
              <li className="flex gap-3"><Clock className="h-4 w-4 mt-0.5 text-brand-400 shrink-0" />
                <span>Disponibles 7J/7 — 24h/24</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Informations</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Accueil</Link></li>
              <li><Link to="/contact/" className="hover:text-white">Contact</Link></li>
              <li><Link to="/mentions-legales/" className="hover:text-white">Mentions légales</Link></li>
              <li><Link to="/toutes-nos-villes/" className="hover:text-white">Toutes nos villes</Link></li>
              <li><Link to="/french_departments/92/" className="hover:text-white">Département 92</Link></li>
            </ul>
          </div>
        </div>

        {/* City columns */}
        <div className="border-t border-ink-800 pt-12 grid gap-10 md:grid-cols-3">
          <CityColumn title="Débouchage Canalisation par ville" pages={canalCities} />
          <CityColumn title="Débouchage WC par ville" pages={wcCities} />
          <CityColumn title="Débouchage Évier par ville" pages={evierCities} />
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-px py-6 text-xs text-ink-500 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} HPA Débouchage. Tous droits réservés.</p>
          <p>Intervention 7J/7 24h/24 en Île-de-France</p>
        </div>
      </div>
    </footer>
  );
}

function CityColumn({ title, pages }: { title: string; pages: { slug: string; route: string }[] }) {
  return (
    <div>
      <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
      <ul className="space-y-1.5 text-xs text-ink-400">
        {pages
          .map((p) => ({ ...p, label: cityLabel(p.slug) }))
          .sort((a, b) => a.label.localeCompare(b.label))
          .map((p) => (
            <li key={p.slug}>
              <Link to={p.route} className="hover:text-white">{p.label}</Link>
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
