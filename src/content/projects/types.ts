export interface CaseStudyArchitectureStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudySeo {
  title?: string;
  description?: string;
  keywords?: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  formulaSummary: string;
  clientType: string;
  clientName: string;
  category: string;
  coverImage: string;
  coverImageAlt?: string;
  tags: string[];
  featuredOnHome: boolean;
  homepageOrder?: number;
  order: number;
  problem: {
    heading: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    heading: string;
    description: string;
    keyDeliverables: string[];
  };
  stack: string[];
  architecture: {
    overview: string;
    flowSteps: CaseStudyArchitectureStep[];
  };
  keyFeatures: Array<{
    title: string;
    description: string;
    tag: string | null;
  }>;
  evidence?: {
    status: string;
    details: string[];
  };
  seo?: CaseStudySeo;
}
