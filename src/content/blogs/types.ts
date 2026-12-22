export interface BlogSeo {
  title?: string;
  description?: string;
  keywords?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  publishDateIso: string;
  dateModified?: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt?: string;
  keywords: string[];
  hashtags?: string[];
  keyTakeaways: string[];
  relatedLinks?: Array<{ label: string; href: string }>;
  content: string[];
  featured?: boolean;
  seo?: BlogSeo;
}
