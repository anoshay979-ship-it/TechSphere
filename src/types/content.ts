export type CategorySlug =
  | 'laptop-accessories'
  | 'computer-accessories'
  | 'audio-wireless'
  | 'smartphone-accessories'
  | 'buying-guides'
  | 'technology-tips';

export interface Category {
  slug: CategorySlug;
  name: string;
  url: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortDescription: string;
  introParagraph: string;
  topics: string[];
  relatedCategories: CategorySlug[];
}

export interface ArticleComparisonRow {
  feature: string;
  optionA: string;
  optionB: string;
}

export interface ArticleSection {
  id: string;
  title: string;
  level: 2 | 3;
  paragraphs: string[];
  bulletPoints?: string[];
  inlineDiagramId?:
    | 'ergonomic-stand-geometry'
    | 'bed-stand-airflow'
    | 'usbc-hub-vs-dock'
    | 'student-carry-kit'
    | 'wireless-mouse-rf-vs-ble'
    | 'usbc-port-pd-matrix'
    | 'desk-ergonomic-zones'
    | 'earbuds-anc-acoustics';
  table?: {
    caption: string;
    headers: [string, string, string];
    rows: ArticleComparisonRow[];
  };
  internalLinkCallout?: {
    label: string;
    href: string;
    context: string;
  };
}

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface ArticleReference {
  title: string;
  publisher: string;
  url: string;
  context: string;
}

export interface AuthorProfile {
  name: string;
  role: string;
  bio: string;
}

export interface Article {
  id: string;
  slug: string;
  url: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: 'Commercial Investigation' | 'Informational / Commercial' | 'Informational';
  articleType: 'Buying Guide' | 'Comparison' | 'Technology Tip';
  category: CategorySlug;
  secondaryCategories: CategorySlug[];
  author: AuthorProfile;
  publishedDate: string;
  modifiedDate: string;
  readingTimeMinutes: number;
  featuredImage: string;
  featuredDiagramId?:
    | 'student-carry-kit'
    | 'usbc-port-pd-matrix'
    | 'desk-ergonomic-zones';
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  excerpt: string;
  intro: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  faqs: ArticleFAQ[];
  conclusion: string;
  relatedSlugs: string[];
  references: ArticleReference[];
  featuredRank?: number;
  editorsPick?: boolean;
  popularGuide?: boolean;
  indexable: boolean;
  hasAffiliateDisclosure: boolean;
}

export interface KeywordMappingEntry {
  cluster: string;
  keyword: string;
  targetMarkets: ('US' | 'UK' | 'CA' | 'AU')[];
  classification: 'Primary' | 'Secondary';
  searchIntent: string;
  recommendedContentType: string;
  targetUrl: string;
  externalMetricsStatus: string;
}

export interface RouteSEO {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
  jsonLd: Record<string, unknown>[];
}
