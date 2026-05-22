import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Renders the "list-professionnels" section: H2 + grid of links to sibling pages.
 * Internal links are intercepted to use React Router (no full reload).
 */
export default function MaillageList({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!ref.current) return;
    const handler = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault();
        navigate(href);
      }
    };
    const el = ref.current;
    el.addEventListener("click", handler);
    return () => el.removeEventListener("click", handler);
  }, [navigate]);

  if (!html) return null;
  return (
    <section className="container-px max-w-content my-16 md:my-20">
      <div
        ref={ref}
        className="maillage"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
