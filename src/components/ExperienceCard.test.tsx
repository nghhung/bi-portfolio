import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import * as fc from 'fast-check';
import { ExperienceCard } from './ExperienceCard';
import type { Experience } from '../types';

// Arbitrary for generating random Experience objects
// Filter out whitespace-only strings to avoid test assertion issues
const nonWhitespaceString = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

const experienceArbitrary = fc.record({
  id: nonWhitespaceString,
  company: nonWhitespaceString,
  title: nonWhitespaceString,
  duration: nonWhitespaceString,
  startDate: fc.date(),
  endDate: fc.option(fc.date(), { nil: null }),
  responsibilities: fc.array(nonWhitespaceString, { minLength: 1 }),
  achievements: fc.array(nonWhitespaceString),
  technologies: fc.array(nonWhitespaceString),
}) as fc.Arbitrary<Experience>;

describe('ExperienceCard', () => {
  describe('Property 2: Experience Entry Completeness', () => {
    it('should render company name, job title, duration, and at least one responsibility for any valid Experience object', () => {
      // Feature: qa-portfolio-website, Property 2: Experience Entry Completeness
      // Validates: Requirements 5.2
      
      fc.assert(
        fc.property(experienceArbitrary, (experience) => {
          const { container, unmount } = render(<ExperienceCard experience={experience} index={0} />);
          
          try {
            // Check that company name, title, and duration are rendered
            expect(container.textContent).toContain(experience.company);
            expect(container.textContent).toContain(experience.title);
            expect(container.textContent).toContain(experience.duration);
            
            // Check that at least one responsibility is rendered
            expect(experience.responsibilities.length).toBeGreaterThan(0);
            const firstResponsibility = experience.responsibilities[0];
            expect(container.textContent).toContain(firstResponsibility);
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 }
      );
    });
  });
});
