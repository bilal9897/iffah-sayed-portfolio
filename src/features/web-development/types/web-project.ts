export interface WebArchitectureLayer {
  layer: string;
  detail: string;
}

export interface WebProjectFaq {
  question: string;
  answer: string;
}

export interface WebProject {
  id: string;
  slug: string;
  kind: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  problemStatement: string;
  solution: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  previewImage: string;
  altText: string;
  width: number;
  height: number;
  keyFeatures: string[];
  systemArchitecture: WebArchitectureLayer[];
  developmentChallenges: string[];
  actualContribution: string[];
  metrics: string;
  relatedIds: string[];
  faqs: WebProjectFaq[];
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}
