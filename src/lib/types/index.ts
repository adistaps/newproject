// ============= Homepage Content Types =============
export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
  sortOrder: number;
}

export interface StatCounter {
  id: string;
  label: string;
  value: string;
  icon?: string;
  pageContext: string;
}

export interface Certification {
  id: string;
  title: string;
  imageUrl: string;
  link?: string;
}

export interface SiteContent {
  key: string;
  value: string;
}

export interface ClientLogo {
  id: string;
  name?: string;
  imageUrl: string;
  sortOrder: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  category?: string;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  photoUrl?: string;
  quote: string;
  pageContext: string;
  sortOrder: number;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImageUrl?: string;
  categoryId?: string;
  authorName: string;
  status: 'draft' | 'published';
  publishedAt?: string;
  createdAt: string;
}

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
}

// ============= Homepage Page Structure =============
export interface HomepageContent {
  heroSlides: HeroSlide[];
  whyChooseUs: Array<{
    id: string;
    title: string;
    description: string;
    imageUrl: string;
  }>;
  companyProfile: {
    title: string;
    description: string;
    imageUrl: string;
  };
  certifications: Certification[];
  visiMisiStats: {
    visi: string;
    misi: string;
    stats: StatCounter[];
  };
  solutions: Array<{
    id: string;
    title: string;
    description: string;
    imageUrl: string;
    link: string;
  }>;
  latestArticles: Article[];
  testimonials: Testimonial[];
  clientLogos: ClientLogo[];
}

// ============= Solution Product Types =============
export interface SolutionCategory {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface SolutionProduct {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  hasIndustryPages: boolean;
  sortOrder: number;
}

export interface ProductIndustryPage {
  id: string;
  productId: string;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface ProductCard {
  id: string;
  name: string;
  seriesName?: string;
  formFactor?: 'tower' | 'rack' | 'tower-rack';
  capacityRange?: string;
  capacityVa?: number;
  imageUrl: string;
  datasheetUrl?: string;
}

export interface PageClientLogo {
  id: string;
  pageType: 'product' | 'industry_page';
  pageId: string;
  name?: string;
  imageUrl: string;
  sortOrder: number;
}

export interface PagePortfolioItem {
  id: string;
  pageType: 'product' | 'industry_page';
  pageId: string;
  title?: string;
  imageUrl: string;
  sortOrder: number;
}

export interface PageDownload {
  id: string;
  pageType: 'product' | 'industry_page';
  pageId: string;
  label: string;
  fileUrl: string;
  sortOrder: number;
}

export interface FormSubmission {
  id: string;
  formType: 'konsultasi' | 'mitra' | 'connect' | 'kalkulator';
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  sourcePage?: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}
