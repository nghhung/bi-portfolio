// Core Types
export type Theme = 'light' | 'dark';

export type Language = 'en' | 'vi';

export type SkillCategory = 'automation' | 'manual' | 'management' | 'training';

export type ArticleCategory = 
  | 'automation-testing'
  | 'manual-testing'
  | 'qa-best-practices'
  | 'team-management'
  | 'career-tips';

// Bilingual Content Type
export interface BilingualContent {
  en: string;
  vi: string;
}

// Interfaces
export interface SectionLink {
  id: string;
  label: string;
  href: string;
}

export interface Skill {
  id: string;
  name: string | BilingualContent;
  icon: React.ReactNode;
  proficiency: number; // 0-100
  category: SkillCategory;
}

export interface Experience {
  id: string;
  company: string;
  title: string | BilingualContent;
  duration: string | BilingualContent;
  startDate: Date;
  endDate: Date | null;
  responsibilities: (string | BilingualContent)[];
  achievements: (string | BilingualContent)[];
  technologies: string[];
}

export interface Project {
  id: string;
  name: string | BilingualContent;
  description: string | BilingualContent;
  technologies: string[];
  outcomes: (string | BilingualContent)[];
  image?: string;
  caseStudyUrl?: string;
  caseStudy?: {
    challenge: string | BilingualContent;
    solution: string | BilingualContent;
    results: (string | BilingualContent)[];
  };
}

export interface Article {
  id: string;
  slug: string;
  title: string | BilingualContent;
  excerpt: string | BilingualContent;
  content: string | BilingualContent;
  featuredImage: string;
  publishDate: Date;
  category: ArticleCategory;
  readingTime: number; // in minutes
  tags: string[];
}

export interface PersonalInfo {
  name: string;
  title: string | BilingualContent;
  tagline: string | BilingualContent;
  profileImage: string;
  resumeUrl: string;
  email: string;
  location: string;
  bio: string | BilingualContent;
  stats: {
    yearsExperience: number;
    projectsCompleted: number;
    teamSizeManaged: number;
    certifications: number;
  };
  socialLinks: {
    linkedin: string;
    github: string;
    email: string;
    twitter?: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormValidationError {
  field: keyof ContactFormData;
  message: string;
}

export interface SkillsData {
  categories: {
    automation: Skill[];
    manual: Skill[];
    management: Skill[];
    training: Skill[];
  };
}

export interface ExperienceData {
  experiences: Experience[];
}

export interface ProjectsData {
  projects: Project[];
}

export interface ArticlesData {
  articles: Article[];
}
