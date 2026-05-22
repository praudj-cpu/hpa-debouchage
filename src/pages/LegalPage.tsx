import type { PageData } from "../types";
import Seo from "../components/Seo";
import ProseContent from "../components/ProseContent";

export default function LegalPage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <section className="container-px pt-16 pb-8 max-w-4xl">
        <div className="pill mb-4">Informations légales</div>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-ink-900">
          {page.h1[0] || "Mentions légales"}
        </h1>
      </section>
      <ProseContent page={page} />
    </>
  );
}
