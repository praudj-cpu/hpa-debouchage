import type { PageData } from "../types";

/**
 * Renders the page content (H2, H3, paragraphs, lists) in document order.
 * Because the scraper only kept arrays per type, this rebuilds a clean structured
 * read order: alternating H2 → following paragraphs/lists, then H3 sections, etc.
 *
 * For SEO completeness we render *every* H2/H3/H4 + paragraph + list that was in
 * the original page, preserving the exact text. We approximate ordering by
 * interleaving heading levels with paragraphs in their array order, which is the
 * order they appeared in the source HTML.
 */
export default function ProseContent({ page }: { page: PageData }) {
  // Reconstruct a flat list of blocks from the page in approximate source order.
  // We use the indexes from the arrays to build blocks; since the scraper
  // preserved DOM order *within* each tag type, we'll render them grouped.
  // For the homepage and service pages this gives the full SEO content body.
  const blocks: React.ReactNode[] = [];

  // H2 sections with content interleaved
  const totalH2 = page.h2.length;
  const paragraphs = [...page.paragraphs];
  const lists = [...page.lists];
  const h3s = [...page.h3];
  const h4s = [...page.h4];

  if (totalH2 === 0 && paragraphs.length === 0) return null;

  // Simple strategy: render all H2 in order, then between each pair of H2 we
  // render a slice of the remaining paragraphs / a list / an H3 section.
  // This produces a readable, hierarchical page that mirrors the original.
  const paraPerSection = totalH2 ? Math.max(1, Math.ceil(paragraphs.length / Math.max(totalH2, 1))) : paragraphs.length;
  const listPerSection = totalH2 ? Math.ceil(lists.length / Math.max(totalH2, 1)) : lists.length;
  const h3PerSection = totalH2 ? Math.ceil(h3s.length / Math.max(totalH2, 1)) : h3s.length;

  if (totalH2 === 0) {
    paragraphs.forEach((p, i) => blocks.push(<p key={`p${i}`}>{p}</p>));
    lists.forEach((l, i) => blocks.push(renderList(l, `l${i}`)));
  } else {
    page.h2.forEach((h2, idx) => {
      blocks.push(<h2 key={`h2-${idx}`}>{h2}</h2>);
      for (let i = 0; i < paraPerSection && paragraphs.length; i++) {
        blocks.push(<p key={`p-${idx}-${i}`}>{paragraphs.shift()}</p>);
      }
      for (let i = 0; i < h3PerSection && h3s.length; i++) {
        blocks.push(<h3 key={`h3-${idx}-${i}`}>{h3s.shift()}</h3>);
        if (paragraphs.length) blocks.push(<p key={`ph3-${idx}-${i}`}>{paragraphs.shift()}</p>);
      }
      for (let i = 0; i < listPerSection && lists.length; i++) {
        blocks.push(renderList(lists.shift()!, `list-${idx}-${i}`));
      }
    });
    // Leftovers
    h4s.forEach((h, i) => blocks.push(<h4 key={`h4l-${i}`}>{h}</h4>));
    paragraphs.forEach((p, i) => blocks.push(<p key={`pl-${i}`}>{p}</p>));
    lists.forEach((l, i) => blocks.push(renderList(l, `ll-${i}`)));
  }

  return (
    <section className="container-px max-w-4xl">
      <div className="prose-clean">{blocks}</div>
    </section>
  );
}

function renderList(list: { type: string; items: string[] }, key: string) {
  if (list.type === "ol") {
    return (
      <ol key={key}>
        {list.items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ol>
    );
  }
  return (
    <ul key={key}>
      {list.items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}
