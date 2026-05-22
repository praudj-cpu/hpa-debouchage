import type { PageData } from "../types";
import Seo from "../components/Seo";
import ProseContent from "../components/ProseContent";

export default function LegalPage({ page }: { page: PageData }) {
  return (
    <>
      <Seo page={page} />
      <section className="container-px pt-16 pb-4 max-w-4xl">
        <div className="pill mb-4">Informations légales</div>
      </section>
      <ProseContent page={page} />
    </>
  );
}
