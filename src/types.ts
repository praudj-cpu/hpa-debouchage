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

export interface PageList {
  type: "ul" | "ol";
  items: string[];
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
  h1: string[];
  h2: string[];
  h3: string[];
  h4: string[];
  h5: string[];
  h6: string[];
  paragraphs: string[];
  lists: PageList[];
  images: PageImage[];
  internal_links: PageLink[];
  category: string;
}

export type PagesMap = Record<string, PageData>;
