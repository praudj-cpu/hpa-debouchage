import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-200 mt-24">
      <div className="container-px py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 grid place-items-center text-white font-bold">
              H
            </div>
            <div className="font-display font-bold text-white text-lg">HPA Débouchage</div>
          </div>
          <p className="text-sm text-ink-400 leading-relaxed">
            L'expert débouchage canalisation, curage et pompage. Intervention rapide
            7j/7, 24h/24 en Île-de-France.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Débouchage Canalisation</Link></li>
            <li><Link to="/debouchage-wc/" className="hover:text-white">Débouchage WC</Link></li>
            <li><Link to="/debouchage-evier/" className="hover:text-white">Débouchage Évier</Link></li>
            <li><Link to="/debouchage-canalisation-92-hauts-de-seine/" className="hover:text-white">Hauts-de-Seine 92</Link></li>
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
          </ul>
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
