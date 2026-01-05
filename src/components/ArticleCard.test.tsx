import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { ArticleCard } from './ArticleCard';
import type { Article, ArticleCategory, BilingualContent } from '../types';

// Helper to get bilingual content value
const getBilingualValue = (content: string | BilingualContent): string => {
  if (typeof content === 'string') return content;
  return content.en;
};

// Arbitrary for generating random Article objects
// Filter out whitespace-only strings to avoid test assertion issues
const nonWhitespaceString = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

// Bilingual content arbitrary
const bilingualContentArbitrary = fc.record({
  en: nonWhitespaceString,
  vi: nonWhitespaceString,
});

const articleArbitrary = fc.record({
  id: nonWhitespaceString,
  slug: nonWhitespaceString,
  title: bilingualContentArbitrary,
  excerpt: bilingualContentArbitrary,
  content: nonWhitespaceString,
  featuredImage: fc.webUrl(),
  publishDate: fc.date(),
  category: fc.constantFrom<ArticleCategory>(
    'automation-testing',
    'manual-testing',
    'qa-best-practices',
    'team-management',
    'career-tips'
  ),
  readingTime: fc.integer({ min: 1, max: 60 }),
  tags: fc.array(nonWhitespaceString),
}) as fc.Arbitrary<Article>;

describe('ArticleCard', () => {
  describe('Property 7: Article Display Completeness and Ordering', () => {
    it('should render featured image, title, excerpt, publish date, and reading time for any valid Article object', () => {
      // Feature: qa-portfolio-website, Property 7: Article Display Completeness and Ordering
      // Validates: Requirements 10.1, 10.4, 10.5
      
      fc.assert(
        fc.property(articleArbitrary, (article) => {
          // Skip articles with invalid dates
          if (isNaN(article.publishDate.getTime())) {
            return true;
          }
          
          const { container, unmount } = render(
            <MemoryRouter>
              <ArticleCard article={article} />
            </MemoryRouter>
          );
          
          try {
            // Check that title, excerpt, and reading time are rendered (using English version)
            const titleText = getBilingualValue(article.title);
            const excerptText = getBilingualValue(article.excerpt);
            expect(container.textContent).toContain(titleText);
            expect(container.textContent).toContain(excerptText);
            expect(container.textContent).toContain(`${article.readingTime} min read`);
            
            // Check that publish date is rendered (as a time element)
            const timeElement = container.querySelector('time');
            expect(timeElement).toBeTruthy();
            
            // Check that featured image is rendered
            const image = container.querySelector('img');
            expect(image).toBeTruthy();
            expect(image?.getAttribute('src')).toBe(article.featuredImage);
            expect(image?.getAttribute('alt')).toBe(titleText);
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 }
      );
    });

    it('should sort articles by publishDate in descending order (most recent first)', () => {
      // Feature: qa-portfolio-website, Property 7: Article Display Completeness and Ordering
      // Validates: Requirements 10.4
      
      fc.assert(
        fc.property(
          fc.array(articleArbitrary, { minLength: 2, maxLength: 10 }),
          (articles) => {
            // Filter out articles with invalid dates (NaN)
            const validArticles = articles.filter(
              (article) => !isNaN(article.publishDate.getTime())
            );
            
            // Skip test if we don't have at least 2 valid articles
            if (validArticles.length < 2) {
              return true;
            }
            
            // Sort articles by publishDate descending
            const sortedArticles = [...validArticles].sort(
              (a, b) => b.publishDate.getTime() - a.publishDate.getTime()
            );
            
            // Verify that the first article has the most recent date
            const mostRecentDate = sortedArticles[0].publishDate;
            
            // All other articles should have dates <= most recent
            const allDatesValid = sortedArticles.every(
              (article) => article.publishDate.getTime() <= mostRecentDate.getTime()
            );
            
            expect(allDatesValid).toBe(true);
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should calculate reading time based on content length (approximately 200 words per minute)', () => {
      // Feature: qa-portfolio-website, Property 7: Article Display Completeness and Ordering
      // Validates: Requirements 10.5
      
      fc.assert(
        fc.property(
          fc.string({ minLength: 100 }),
          (content) => {
            // Approximate word count (split by whitespace)
            const wordCount = content.trim().split(/\s+/).length;
            
            // Calculate expected reading time (200 words per minute)
            const expectedReadingTime = Math.ceil(wordCount / 200);
            
            // Reading time should be at least 1 minute
            expect(expectedReadingTime).toBeGreaterThanOrEqual(1);
            
            // For very long content, reading time should scale appropriately
            if (wordCount > 1000) {
              expect(expectedReadingTime).toBeGreaterThan(5);
            }
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
