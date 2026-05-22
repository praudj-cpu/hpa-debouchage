import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTASection({
  title = "Une question ? Un devis ?",
  subtitle = "Appelez-nous 24/7 ou demandez un devis gratuit en ligne. Réponse dans l'heure.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container-px my-16 md:my-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-10 md:p-14 shadow-elev">
        <div
          aria-hidden
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand-500/30 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold">{title}</h2>
          <p className="mt-3 text-brand-100 text-lg">{subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:+33667282828"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-soft hover:bg-brand-50"
            >
              <Phone className="h-4 w-4" />
              06.67.28.28.28
            </a>
            <Link
              to="/contact/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Demander un devis gratuit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
