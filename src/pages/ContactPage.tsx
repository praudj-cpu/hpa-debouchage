import type { PageData } from "../types";
import Seo from "../components/Seo";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <section className="container-px pt-16 pb-12 max-w-5xl">
        <div className="pill mb-4">Contact</div>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-ink-900">
          Appelez Nous — 7J/7 24h/24
        </h1>
        <p className="mt-4 text-ink-600 text-lg max-w-2xl">
          Pour une intervention rapide ou un devis gratuit, appelez-nous ou
          envoyez-nous un message. Nous vous répondons dans l'heure.
        </p>
      </section>

      <section className="container-px max-w-5xl grid md:grid-cols-2 gap-6 mb-20">
        <div className="rounded-3xl ring-1 ring-ink-100 bg-white shadow-soft p-8">
          <h2 className="text-2xl font-display font-bold text-ink-900">Coordonnées</h2>
          <ul className="mt-6 space-y-5">
            <li className="flex gap-4">
              <span className="w-10 h-10 rounded-xl bg-brand-50 grid place-items-center text-brand-600">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-ink-500">Téléphone</div>
                <a href="tel:+33667282828" className="text-lg font-semibold text-ink-900 hover:text-brand-700">
                  06.67.28.28.28
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="w-10 h-10 rounded-xl bg-brand-50 grid place-items-center text-brand-600">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-ink-500">Email</div>
                <a href="mailto:contacthpaplus@gmail.com" className="text-lg font-semibold text-ink-900 hover:text-brand-700">
                  contacthpaplus@gmail.com
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="w-10 h-10 rounded-xl bg-brand-50 grid place-items-center text-brand-600">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-ink-500">Bureau</div>
                <div className="text-lg font-semibold text-ink-900">
                  53 Rue des Suisses<br />92000 Nanterre
                </div>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="w-10 h-10 rounded-xl bg-brand-50 grid place-items-center text-brand-600">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-ink-500">Disponibilité</div>
                <div className="text-lg font-semibold text-ink-900">7J/7 — 24h/24</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl ring-1 ring-ink-100 bg-white shadow-soft p-8">
          <h2 className="text-2xl font-display font-bold text-ink-900">Demande de Devis</h2>
          <p className="mt-2 text-sm text-ink-600">
            Décrivez votre problème, nous vous rappelons rapidement.
          </p>
          {/* Form intentionally left static for Lovable wiring */}
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => { e.preventDefault(); alert("Formulaire à connecter — voir README"); }}
          >
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Nom</label>
              <input type="text" required className="w-full rounded-xl border border-ink-200 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Téléphone</label>
              <input type="tel" required className="w-full rounded-xl border border-ink-200 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Email</label>
              <input type="email" className="w-full rounded-xl border border-ink-200 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Message</label>
              <textarea rows={4} className="w-full rounded-xl border border-ink-200 px-4 py-2.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none" />
            </div>
            <button type="submit" className="btn-primary w-full">
              Envoyer ma demande
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
