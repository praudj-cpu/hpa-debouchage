import type { PageImage } from "../types";

export default function Gallery({ images, title = "Nos interventions" }: { images: PageImage[]; title?: string }) {
  if (!images || images.length === 0) return null;
  const showcase = images.filter(
    (img) =>
      img.local &&
      (img.src.includes("debouchage-canalisation-hpa-") ||
        img.src.includes("entreprise-hpa") ||
        img.src.includes("plombier")) &&
      img.src.match(/\d{3,}x\d{3,}/)
  );
  const pool = showcase.length >= 3 ? showcase : images.filter((i) => i.local).slice(0, 6);
  if (pool.length === 0) return null;
  return (
    <section className="container-px my-16 md:my-24">
      <div className="max-w-2xl mb-8">
        <div className="pill mb-3">Réalisations</div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-ink-900">{title}</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pool.slice(0, 6).map((img, i) => (
          <div key={i} className="aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-ink-100 bg-ink-50">
            <img
              src={img.local}
              alt={img.alt || `Intervention HPA ${i + 1}`}
              title={img.title || undefined}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
