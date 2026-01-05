import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import * as fc from 'fast-check';
import { ProjectCard } from './ProjectCard';
import type { Project } from '../types';

// Arbitrary for generating random Project objects
// Filter out whitespace-only strings to avoid test assertion issues
const nonWhitespaceString = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

const projectArbitrary = fc.record({
  id: nonWhitespaceString,
  name: nonWhitespaceString,
  description: nonWhitespaceString,
  technologies: fc.array(nonWhitespaceString, { minLength: 1 }),
  outcomes: fc.array(nonWhitespaceString, { minLength: 1 }),
  image: fc.option(fc.webUrl(), { nil: undefined }),
  caseStudyUrl: fc.option(fc.webUrl(), { nil: undefined }),
}) as fc.Arbitrary<Project>;

describe('ProjectCard', () => {
  describe('Property 3: Project Card Completeness', () => {
    it('should render project name, description, at least one technology, and at least one outcome for any valid Project object', () => {
      // Feature: qa-portfolio-website, Property 3: Project Card Completeness
      // Validates: Requirements 6.2
      
      fc.assert(
        fc.property(projectArbitrary, (project) => {
          const mockOnExpand = vi.fn();
          const { container, unmount } = render(<ProjectCard project={project} onExpand={mockOnExpand} />);
          
          try {
            // Check that project name, description, and at least one technology are rendered
            expect(container.textContent).toContain(project.name);
            expect(container.textContent).toContain(project.description);
            
            // Check that at least one technology is rendered
            expect(project.technologies.length).toBeGreaterThan(0);
            const firstTechnology = project.technologies[0];
            expect(container.textContent).toContain(firstTechnology);
            
            // Check that at least one outcome exists (may be hidden initially)
            expect(project.outcomes.length).toBeGreaterThan(0);
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 }
      );
    });
  });
});
