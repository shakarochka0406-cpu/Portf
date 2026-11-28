export type ProjectCategory =
  | 'ALL'
  | 'PRODUCT & CRM'
  | 'SYSTEMS & LMS'
  | 'SAAS & AUTOMATION'
  | 'RESEARCH & OSINT';

export type ProjectStatus =
  | 'In Development'
  | 'Active Prototype'
  | 'Concept & Architecture'
  | 'Research Concept'
  | 'Paused / Archive';

export interface ProjectCaseStudy {
  problem: string;
  goal: string;
  architecture: string[];
  process: string[];
  technologies: string[];
  screenshots: {
    url: string;
    caption: string;
  }[];
  result: string;
  projectUrl: string;
  projectLinkLabel: string;
}

export interface Project {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  summary: string;
  status: ProjectStatus;
  year: string;
  image: string;
  isConcept: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface ApproachPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  tasks: string[];
  responsibilities: string[];
  achievements: string[];
  kind: 'experience' | 'learning';
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface PortfolioState {
  projects: Project[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}
