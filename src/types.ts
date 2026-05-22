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
  /**
   * Cleaned inner HTML of the page's main content area, with all inline
   * links (internal + external) preserved verbatim. Rendered as-is by
   * <ProseContent> to keep the original WordPress copy 100% intact.
   */
  content_html: string;
  images: PageImage[];
  internal_links: PageLink[];
  external_links: PageLink[];
  category: string;
}

export type PagesMap = Record<string, PageData>;
