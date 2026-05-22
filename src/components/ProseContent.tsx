import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import type { PageData } from "../types";

/**
 * Renders the page body EXACTLY as it appeared on the original WordPress site.
 *
 * The `content_html` string was extracted by our scraper and contains:
 *   - all H2/H3/H4/H5/H6 in their original DOM order
 *   - all <p>, <ul>, <ol> with original text and inline <strong>/<em>
 *   - every <a href="..."> preserved (internal + external), with target+rel
 *     already set correctly for external ones
 *
 * We inject it via dangerouslySetInnerHTML and intercept clicks on internal
 * links so React Router handles them client-side (no full page reload).
 */
export default function ProseContent({ page }: { page: PageData }) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!ref.current) return;
    const handler = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      // Internal route → React Router
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        navigate(href);
      }
      // External links keep their default behavior (target=_blank already set)
    };
    const el = ref.current;
    el.addEventListener("click", handler);
    return () => el.removeEventListener("click", handler);
  }, [navigate]);

  if (!page.content_html) return null;

  return (
    <section className="container-px max-w-4xl">
      <div
        ref={ref}
        className="prose-clean"
        dangerouslySetInnerHTML={{ __html: page.content_html }}
      />
    </section>
  );
}
