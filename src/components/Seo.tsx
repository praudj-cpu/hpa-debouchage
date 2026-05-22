import { Helmet } from "react-helmet-async";
import type { PageData } from "../types";

/**
 * Renders the per-page SEO tags exactly as they were on the original WordPress site:
 * title, meta description, canonical, OpenGraph tags, robots, JSON-LD schema.
 */
export default function Seo({ page }: { page: PageData }) {
  const canonical = page.canonical || page.url;
  return (
    <Helmet>
      <title>{page.title}</title>
      {page.meta_description && (
        <meta name="description" content={page.meta_description} />
      )}
      <link rel="canonical" href={canonical} />
      {page.robots && <meta name="robots" content={page.robots} />}

      {/* OpenGraph */}
      <meta property="og:title" content={page.og.title || page.title} />
      {(page.og.description || page.meta_description) && (
        <meta
          property="og:description"
          content={page.og.description || page.meta_description}
        />
      )}
      <meta property="og:url" content={page.og.url || canonical} />
      <meta property="og:type" content={page.og.type || "website"} />
      <meta property="og:site_name" content={page.og.site_name || "HPA Debouchage"} />
      <meta property="og:locale" content={page.og.locale || "fr_FR"} />
      {page.og.image && <meta property="og:image" content={page.og.image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      {page.meta_description && (
        <meta name="twitter:description" content={page.meta_description} />
      )}

      {/* JSON-LD schemas preserved from the original site */}
      {page.schema_org?.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
