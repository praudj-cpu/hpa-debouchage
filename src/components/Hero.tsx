import { Phone, Clock, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  showStats?: boolean;
}

export default function Hero({ eyebrow, title, subtitle, showStats = true }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 to-white pt-12 pb-16 md:pt-20 md:pb-24">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 50% 0%, rgba(47,127,255,0.18) 0%, rgba(47,127,255,0) 70%)",
        }}
      />
      <div className="container-px">
        <div className="max-w-3xl">
          {eyebrow && (
            <div className="pill mb-5">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
              {eyebrow}
            </div>
          )}
          <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight text-ink-900">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+33667282828" className="btn-primary">
              <Phone className="h-4 w-4" />
              06.67.28.28.28
            </a>
            <Link to="/contact/" className="btn-ghost">
              Demander un devis gratuit
            </Link>
          </div>

          {showStats && (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Stat icon={<Star className="h-5 w-5" />} value="5000+" label="Clients satisfaits" />
              <Stat icon={<ShieldCheck className="h-5 w-5" />} value="15+" label="Années d'expérience" />
              <Stat icon={<Clock className="h-5 w-5" />} value="< 1h" label="Intervention" />
              <Stat icon={<Phone className="h-5 w-5" />} value="24/7" label="Disponibilité" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white ring-1 ring-ink-100 p-4 shadow-soft">
      <div className="flex items-center gap-2 text-brand-600">{icon}</div>
      <div className="mt-2 text-2xl font-display font-bold text-ink-900">{value}</div>
      <div className="text-xs text-ink-500 mt-0.5">{label}</div>
    </div>
  );
}
