import { CheckCircle2, Truck, Wrench, BadgeCheck, Banknote, MapPin } from "lucide-react";

const FEATURES = [
  { icon: <Truck />, title: "Intervention rapide", text: "Nos déboucheurs interviennent en moins d'une heure, 7j/7 et 24h/24." },
  { icon: <Wrench />, title: "Matériel professionnel", text: "Caméra d'inspection, hydrocurage, furet, camion pompe haute pression." },
  { icon: <BadgeCheck />, title: "Agréé assurance", text: "Nos interventions sont remboursables par votre assurance habitation." },
  { icon: <Banknote />, title: "Tarif transparent", text: "Devis gratuit et personnalisé dans l'heure, sans surprise." },
  { icon: <CheckCircle2 />, title: "Plombier certifié", text: "Plus de 15 ans d'expérience et 5000 clients satisfaits." },
  { icon: <MapPin />, title: "Île-de-France", text: "Présents dans toute la région avec un focus sur les Hauts-de-Seine (92)." },
];

export default function FeatureGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-px">
        <div className="max-w-2xl mb-10">
          <div className="pill mb-3">Pourquoi nous choisir</div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink-900">
            Une équipe d'experts à votre service
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white ring-1 ring-ink-100 p-6 shadow-soft hover:shadow-elev transition"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 grid place-items-center group-hover:bg-brand-600 group-hover:text-white transition">
                {f.icon}
              </div>
              <h3 className="mt-4 font-display font-semibold text-lg text-ink-900">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
