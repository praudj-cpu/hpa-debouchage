export interface PageImage {
  src: string;
  local?: string;
  alt: string;
  title: string;
}

export interface PageLink {
  href: string;
  text: string;
}

export interface PageData {
  slug: string;
  url: string;
  route: string;
  title: string;
  meta_description: string;
  canonical: string;
  og: Record<string, string>;
  robots: string;
  schema_org: unknown[];
  /** Cleaned inner HTML of the page's main editorial content. */
  content_html: string;
  /** HTML for the "list-professionnels" maillage section (links to sibling pages). */
  maillage_html: string;
  /** H1 from #section-banner (sectioned template only). */
  h1: string;
  /** Tagline from #section-banner. */
  intro: string;
  images: PageImage[];
  internal_links: PageLink[];
  external_links: PageLink[];
  category: string;
  /** "content" | "sectioned" | "standard" */
  template: string;
}

export type PagesMap = Record<string, PageData>;
