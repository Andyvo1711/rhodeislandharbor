export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  location?: string;
  region?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
  authorRole?: string;
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: string;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: string;
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CategoryDefinition {
  slug: string;
  name: string;
  subtitle: string;
}

export interface LocationDefinition {
  slug: string;
  name: string;
  region: string;
}

export interface RegionDefinition {
  slug: string;
  name: string;
}
