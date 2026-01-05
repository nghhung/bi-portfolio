import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import * as fc from 'fast-check';
import { SkillCard } from './SkillCard';
import type { Skill, SkillCategory } from '../types';

// Arbitrary for generating random Skill objects
// Filter out whitespace-only strings to avoid test assertion issues
const nonWhitespaceString = fc.string({ minLength: 1 }).filter(s => s.trim().length > 0);

const skillArbitrary = fc.record({
  id: nonWhitespaceString,
  name: nonWhitespaceString,
  icon: fc.constantFrom('🤖', '🌲', '🎭', '🔌', '⚡', '📋', '✍️', '🐛', '🔍', '🔄'),
  proficiency: fc.integer({ min: 0, max: 100 }),
  category: fc.constantFrom<SkillCategory>('automation', 'manual', 'management', 'training'),
}) as fc.Arbitrary<Skill>;

describe('SkillCard', () => {
  describe('Property 1: Skill Card Completeness', () => {
    it('should render icon, name, and proficiency indicator for any valid Skill object', () => {
      // Feature: qa-portfolio-website, Property 1: Skill Card Completeness
      // Validates: Requirements 4.2
      
      fc.assert(
        fc.property(skillArbitrary, (skill) => {
          const { container, unmount } = render(<SkillCard skill={skill} />);
          
          try {
            // Check that icon is rendered (as text content)
            const iconElement = container.querySelector('.text-4xl');
            expect(iconElement).toBeTruthy();
            expect(iconElement?.textContent).toBe(String(skill.icon));
            
            // Check that name is rendered (using container query to avoid multiple matches)
            const nameElement = container.querySelector('h3');
            expect(nameElement).toBeTruthy();
            expect(nameElement?.textContent).toBe(skill.name);
            
            // Check that proficiency indicator exists (progressbar role)
            const progressBar = container.querySelector('[role="progressbar"]');
            expect(progressBar).toBeTruthy();
            expect(progressBar?.getAttribute('aria-valuenow')).toBe(String(skill.proficiency));
            
            // Check that proficiency percentage is displayed
            expect(container.textContent).toContain(`${skill.proficiency}%`);
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 }
      );
    });
  });
});
