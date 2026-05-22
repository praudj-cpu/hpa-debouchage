import type { PageData } from "../types";
import Seo from "../components/Seo";
import ProseContent from "../components/ProseContent";
import CTASection from "../components/CTASection";

export default function JobPage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <section className="container-px pt-16 pb-8 max-w-4xl">
        <div className="pill mb-4">Service</div>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-ink-900">
          {page.title.replace(/\s*-\s*HPA.*$/i, "")}
        </h1>
        {page.meta_description && (
          <p className="mt-4 text-lg text-ink-600 max-w-3xl">{page.meta_description}</p>
        )}
      </section>
      <ProseContent page={page} />
      <CTASection />
    </>
  );
}
