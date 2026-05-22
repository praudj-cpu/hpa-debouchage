import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page introuvable — HPA Débouchage</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="container-px py-24 text-center max-w-2xl">
        <div className="text-7xl font-display font-extrabold text-brand-600">404</div>
        <h1 className="mt-4 text-3xl font-display font-bold text-ink-900">Page introuvable</h1>
        <p className="mt-3 text-ink-600">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link to="/" className="btn-primary mt-8">Retour à l'accueil</Link>
      </section>
    </>
  );
}
