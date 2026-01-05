import { describe, it, expect } from 'vitest';
import { articlesData } from '../data/articles';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import { personalInfo } from '../data/personal';
import type { Article, Project, Experience, BilingualContent, ArticleCategory } from '../types';

// Helper to check if value is BilingualContent
function isBilingualContent(value: unknown): value is BilingualContent {
  return (
    typeof value === 'object' &&
    value !== null &&
    'en' in value &&
    'vi' in value &&
    typeof (value as BilingualContent).en === 'string' &&
    typeof (value as BilingualContent).vi === 'string'
  );
}

// Helper to get string value from string or BilingualContent
function getStringValue(value: string | BilingualContent, lang: 'en' | 'vi' = 'en'): string {
  if (typeof value === 'string') return value;
  return value[lang];
}

// Valid article categories
const validCategories: ArticleCategory[] = [
  'automation-testing',
  'manual-testing',
  'qa-best-practices',
  'team-management',
  'career-tips',
];

describe('Data Validation Tests', () => {
  describe('Articles Data Validation', () => {
    it('should have at least one article', () => {
      expect(articlesData.articles.length).toBeGreaterThan(0);
    });

    it('should have unique article IDs', () => {
      const ids = articlesData.articles.map((a) => a.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have unique article slugs', () => {
      const slugs = articlesData.articles.map((a) => a.slug);
      const uniqueSlugs = new Set(slugs);
      expect(uniqueSlugs.size).toBe(slugs.length);
    });

    it('should have valid article structure for each article', () => {
      articlesData.articles.forEach((article: Article) => {
        // Required fields
        expect(article.id).toBeTruthy();
        expect(article.slug).toBeTruthy();
        expect(article.featuredImage).toBeTruthy();
        expect(article.publishDate).toBeInstanceOf(Date);
        expect(validCategories).toContain(article.category);
        expect(article.readingTime).toBeGreaterThan(0);
        expect(article.tags.length).toBeGreaterThan(0);

        // Title validation
        const titleEn = getStringValue(article.title, 'en');
        const titleVi = getStringValue(article.title, 'vi');
        expect(titleEn.trim().length).toBeGreaterThan(0);
        expect(titleVi.trim().length).toBeGreaterThan(0);

        // Excerpt validation
        const excerptEn = getStringValue(article.excerpt, 'en');
        const excerptVi = getStringValue(article.excerpt, 'vi');
        expect(excerptEn.trim().length).toBeGreaterThan(0);
        expect(excerptVi.trim().length).toBeGreaterThan(0);

        // Content validation
        const contentValue = getStringValue(article.content, 'en');
        expect(contentValue.trim().length).toBeGreaterThan(0);
      });
    });

    it('should have valid slug format (lowercase, hyphenated)', () => {
      articlesData.articles.forEach((article) => {
        expect(article.slug).toMatch(/^[a-z0-9-]+$/);
        expect(article.slug).not.toMatch(/--/); // No double hyphens
        expect(article.slug).not.toMatch(/^-|-$/); // No leading/trailing hyphens
      });
    });

    it('should have publish dates in the past or present', () => {
      const now = new Date();
      articlesData.articles.forEach((article) => {
        expect(article.publishDate.getTime()).toBeLessThanOrEqual(now.getTime());
      });
    });

    it('should have reasonable reading time (1-60 minutes)', () => {
      articlesData.articles.forEach((article) => {
        expect(article.readingTime).toBeGreaterThanOrEqual(1);
        expect(article.readingTime).toBeLessThanOrEqual(60);
      });
    });

    it('should have bilingual title and excerpt', () => {
      articlesData.articles.forEach((article) => {
        expect(isBilingualContent(article.title)).toBe(true);
        expect(isBilingualContent(article.excerpt)).toBe(true);
      });
    });
  });

  describe('Projects Data Validation', () => {
    it('should have at least one project', () => {
      expect(projectsData.projects.length).toBeGreaterThan(0);
    });

    it('should have unique project IDs', () => {
      const ids = projectsData.projects.map((p) => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have valid project structure for each project', () => {
      projectsData.projects.forEach((project: Project) => {
        // Required fields
        expect(project.id).toBeTruthy();
        
        // Name validation
        const nameEn = getStringValue(project.name, 'en');
        const nameVi = getStringValue(project.name, 'vi');
        expect(nameEn.trim().length).toBeGreaterThan(0);
        expect(nameVi.trim().length).toBeGreaterThan(0);

        // Description validation
        const descEn = getStringValue(project.description, 'en');
        const descVi = getStringValue(project.description, 'vi');
        expect(descEn.trim().length).toBeGreaterThan(0);
        expect(descVi.trim().length).toBeGreaterThan(0);

        // Technologies validation
        expect(project.technologies.length).toBeGreaterThan(0);
        project.technologies.forEach((tech) => {
          expect(tech.trim().length).toBeGreaterThan(0);
        });

        // Outcomes validation
        expect(project.outcomes.length).toBeGreaterThan(0);
        project.outcomes.forEach((outcome) => {
          const outcomeEn = getStringValue(outcome, 'en');
          const outcomeVi = getStringValue(outcome, 'vi');
          expect(outcomeEn.trim().length).toBeGreaterThan(0);
          expect(outcomeVi.trim().length).toBeGreaterThan(0);
        });
      });
    });

    it('should have valid case study structure if present', () => {
      projectsData.projects.forEach((project) => {
        if (project.caseStudy) {
          // Challenge validation
          const challengeEn = getStringValue(project.caseStudy.challenge, 'en');
          const challengeVi = getStringValue(project.caseStudy.challenge, 'vi');
          expect(challengeEn.trim().length).toBeGreaterThan(0);
          expect(challengeVi.trim().length).toBeGreaterThan(0);

          // Solution validation
          const solutionEn = getStringValue(project.caseStudy.solution, 'en');
          const solutionVi = getStringValue(project.caseStudy.solution, 'vi');
          expect(solutionEn.trim().length).toBeGreaterThan(0);
          expect(solutionVi.trim().length).toBeGreaterThan(0);

          // Results validation
          expect(project.caseStudy.results.length).toBeGreaterThan(0);
          project.caseStudy.results.forEach((result) => {
            const resultEn = getStringValue(result, 'en');
            const resultVi = getStringValue(result, 'vi');
            expect(resultEn.trim().length).toBeGreaterThan(0);
            expect(resultVi.trim().length).toBeGreaterThan(0);
          });
        }
      });
    });

    it('should have bilingual name and description', () => {
      projectsData.projects.forEach((project) => {
        expect(isBilingualContent(project.name) || typeof project.name === 'string').toBe(true);
        expect(isBilingualContent(project.description)).toBe(true);
      });
    });
  });

  describe('Experience Data Validation', () => {
    it('should have at least one experience entry', () => {
      expect(experienceData.experiences.length).toBeGreaterThan(0);
    });

    it('should have unique experience IDs', () => {
      const ids = experienceData.experiences.map((e) => e.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have valid experience structure for each entry', () => {
      experienceData.experiences.forEach((exp: Experience) => {
        // Required fields
        expect(exp.id).toBeTruthy();
        expect(exp.company.trim().length).toBeGreaterThan(0);
        
        // Title validation
        const titleValue = getStringValue(exp.title, 'en');
        expect(titleValue.trim().length).toBeGreaterThan(0);

        // Duration validation
        const durationEn = getStringValue(exp.duration, 'en');
        const durationVi = getStringValue(exp.duration, 'vi');
        expect(durationEn.trim().length).toBeGreaterThan(0);
        expect(durationVi.trim().length).toBeGreaterThan(0);

        // Date validation
        expect(exp.startDate).toBeInstanceOf(Date);
        expect(exp.startDate.getTime()).not.toBeNaN();
        
        if (exp.endDate !== null) {
          expect(exp.endDate).toBeInstanceOf(Date);
          expect(exp.endDate.getTime()).toBeGreaterThan(exp.startDate.getTime());
        }

        // Responsibilities validation
        expect(exp.responsibilities.length).toBeGreaterThan(0);
        exp.responsibilities.forEach((resp) => {
          const respEn = getStringValue(resp, 'en');
          const respVi = getStringValue(resp, 'vi');
          expect(respEn.trim().length).toBeGreaterThan(0);
          expect(respVi.trim().length).toBeGreaterThan(0);
        });

        // Achievements validation
        expect(exp.achievements.length).toBeGreaterThan(0);
        exp.achievements.forEach((ach) => {
          const achEn = getStringValue(ach, 'en');
          const achVi = getStringValue(ach, 'vi');
          expect(achEn.trim().length).toBeGreaterThan(0);
          expect(achVi.trim().length).toBeGreaterThan(0);
        });

        // Technologies validation
        expect(exp.technologies.length).toBeGreaterThan(0);
        exp.technologies.forEach((tech) => {
          expect(tech.trim().length).toBeGreaterThan(0);
        });
      });
    });

    it('should have experiences sorted by start date (most recent first)', () => {
      const experiences = experienceData.experiences;
      for (let i = 0; i < experiences.length - 1; i++) {
        expect(experiences[i].startDate.getTime()).toBeGreaterThanOrEqual(
          experiences[i + 1].startDate.getTime()
        );
      }
    });

    it('should have only one current position (endDate is null)', () => {
      const currentPositions = experienceData.experiences.filter((e) => e.endDate === null);
      expect(currentPositions.length).toBeLessThanOrEqual(1);
    });

    it('should have bilingual duration', () => {
      experienceData.experiences.forEach((exp) => {
        expect(isBilingualContent(exp.duration)).toBe(true);
      });
    });
  });

  describe('Personal Data Validation', () => {
    it('should have valid personal info structure', () => {
      expect(personalInfo.name.trim().length).toBeGreaterThan(0);
      expect(personalInfo.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      expect(personalInfo.location.trim().length).toBeGreaterThan(0);
      expect(personalInfo.profileImage.trim().length).toBeGreaterThan(0);
      expect(personalInfo.resumeUrl.trim().length).toBeGreaterThan(0);
    });

    it('should have valid stats', () => {
      expect(personalInfo.stats.yearsExperience).toBeGreaterThan(0);
      expect(personalInfo.stats.projectsCompleted).toBeGreaterThan(0);
      expect(personalInfo.stats.teamSizeManaged).toBeGreaterThan(0);
      expect(personalInfo.stats.certifications).toBeGreaterThanOrEqual(0);
    });

    it('should have valid social links', () => {
      expect(personalInfo.socialLinks.linkedin).toMatch(/^https?:\/\//);
      expect(personalInfo.socialLinks.github).toMatch(/^https?:\/\//);
      expect(personalInfo.socialLinks.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    });

    it('should have bilingual tagline and bio', () => {
      expect(isBilingualContent(personalInfo.tagline)).toBe(true);
      expect(isBilingualContent(personalInfo.bio)).toBe(true);
    });
  });

  describe('Cross-Data Consistency', () => {
    it('should have consistent years of experience with earliest job', () => {
      const earliestJob = experienceData.experiences[experienceData.experiences.length - 1];
      const yearsFromData = personalInfo.stats.yearsExperience;
      const currentYear = new Date().getFullYear();
      const startYear = earliestJob.startDate.getFullYear();
      const calculatedYears = currentYear - startYear;
      
      // Allow 2 year tolerance (stats may be rounded or not updated)
      expect(Math.abs(yearsFromData - calculatedYears)).toBeLessThanOrEqual(2);
    });

    it('should have project count consistent with stats', () => {
      // Projects in data should be less than or equal to stats (some projects may not be listed)
      expect(projectsData.projects.length).toBeLessThanOrEqual(
        personalInfo.stats.projectsCompleted
      );
    });
  });
});
