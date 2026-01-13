
export interface CaseStudy {
  id: string;
  company: string;
  title: string;
  singleMessage?: string;
  shortDesc: string;
  imageUrl: string;
  problem: string;
  solutions: { 
    label: string; 
    pros?: string; 
    cons?: string; 
    scalability?: string; 
    cost?: string; 
    impact?: string;
    friction?: string;
    effectiveness?: string;
  }[];
  choice: string;
  metrics: { label: string; value: string }[];
  workflow: string[];
  outcome: string[];
  lessons: string;
  category: 'AI Ops' | 'MasterData' | 'Product Strategy';
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
