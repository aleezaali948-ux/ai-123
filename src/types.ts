export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  items: string[];
  features: string[];
  architectureNote: string;
  iconName: string;
  size: 'large' | 'medium' | 'horizontal' | 'vertical';
  accentColor: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  code: string;
  iconName: string;
  headline: string;
  description: string;
  statNumber: string;
  statLabel: string;
  useCases: {
    title: string;
    description: string;
    impact: string;
  }[];
  architectureHighlight?: string;
  architectureNote?: string;
  roiEstimate: string;
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  nodes: {
    name: string;
    level: string;
    description: string;
    spec: string;
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  duration: string;
  keyActivity: string;
}

export interface ConsultationFormData {
  fullName: string;
  email: string;
  companyName: string;
  phone: string;
  industry: string;
  primaryGoal: string;
  timeline: string;
  budgetRange: string;
  notes: string;
}
