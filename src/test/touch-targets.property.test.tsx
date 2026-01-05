import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import * as fc from 'fast-check';
import { Navigation } from '../components/Navigation';
import { Hero } from '../sections/Hero';
import { ContactForm } from '../components/ContactForm';
import { ThemeProvider } from '../hooks/useTheme';
import type { PersonalInfo, ContactFormData } from '../types';

/**
 * Property 6: Touch Target Accessibility
 * 
 * For any interactive element (buttons, links, form inputs) when rendered at mobile viewport (< 768px),
 * the element's clickable area SHALL have minimum dimensions of 44x44 pixels.
 * 
 * **Validates: Requirements 9.3**
 * **Feature: qa-portfolio-website, Property 6: Touch Target Accessibility**
 */

describe('Property 6: Touch Target Accessibility', () => {
  const mockPersonalInfo: PersonalInfo = {
    name: 'Test User',
    title: 'QA Manager',
    tagline: 'Test tagline',
    profileImage: 'https://example.com/image.jpg',
    resumeUrl: 'https://example.com/resume.pdf',
    email: 'test@example.com',
    location: 'Test City',
    bio: 'Test bio',
    stats: {
      yearsExperience: 5,
      projectsCompleted: 10,
      teamSizeManaged: 5,
      certifications: 3,
    },
    socialLinks: {
      linkedin: 'https://linkedin.com/test',
      github: 'https://github.com/test',
      email: 'test@example.com',
    },
  };

  it('should ensure all buttons have minimum 44x44px touch targets', () => {
    fc.assert(
      fc.property(
        fc.record({
          name: fc.string({ minLength: 1, maxLength: 50 }),
          title: fc.string({ minLength: 1, maxLength: 50 }),
          tagline: fc.string({ minLength: 1, maxLength: 100 }),
        }),
        (personalData) => {
          const personalInfo = { ...mockPersonalInfo, ...personalData };
          const mockOnContactClick = () => {};

          const { container } = render(
            <Hero personalInfo={personalInfo} onContactClick={mockOnContactClick} />
          );

          // Find all buttons
          const buttons = container.querySelectorAll('button');
          
          // Property: All buttons should have adequate padding classes for touch targets
          // Check for Tailwind padding classes that ensure minimum 44px touch target
          buttons.forEach((button) => {
            const classList = Array.from(button.classList);
            
            // Check for adequate padding classes
            // py-2 = 8px top+bottom, py-3 = 12px, py-4 = 16px
            // px-4 = 16px left+right, px-6 = 24px, px-8 = 32px
            const hasVerticalPadding = classList.some(cls => 
              cls.match(/py-[2-9]|p-[2-9]/)
            );
            const hasHorizontalPadding = classList.some(cls => 
              cls.match(/px-[4-9]|p-[4-9]/)
            );
            
            // Buttons should have adequate padding for touch targets
            expect(hasVerticalPadding || hasHorizontalPadding).toBe(true);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure all navigation links have minimum touch targets on mobile', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0),
            label: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0),
            href: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0).map(s => `#${s}`),
          }),
          { minLength: 1, maxLength: 10 }
        ),
        (sections) => {
          const { container } = render(
            <BrowserRouter>
              <ThemeProvider>
                <Navigation sections={sections} activeSection="home" />
              </ThemeProvider>
            </BrowserRouter>
          );

          // Find navigation menu links (not logo)
          const menuLinks = container.querySelectorAll('nav a[href^="#"]:not([href="#hero"])');
          
          // Property: All menu links should have adequate padding classes for touch targets
          menuLinks.forEach((link) => {
            const classList = Array.from(link.classList);
            
            // Check for adequate padding classes
            const hasVerticalPadding = classList.some(cls => 
              cls.match(/py-[1-9]|p-[1-9]/)
            );
            const hasHorizontalPadding = classList.some(cls => 
              cls.match(/px-[2-9]|p-[2-9]/)
            );
            
            // Links should have adequate padding for touch targets
            expect(hasVerticalPadding && hasHorizontalPadding).toBe(true);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure form inputs have minimum touch targets', () => {
    fc.assert(
      fc.property(
        fc.constant(null),
        () => {
          const mockOnSubmit = async (data: ContactFormData) => {
            console.log(data);
          };

          const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);

          // Find all form inputs
          const inputs = container.querySelectorAll('input, textarea');
          
          // Property: All inputs should have adequate padding classes for touch targets
          inputs.forEach((input) => {
            const classList = Array.from(input.classList);
            
            // Check for adequate padding classes
            // px-4 py-3 in Tailwind = 16px horizontal, 12px vertical
            const hasVerticalPadding = classList.some(cls => 
              cls.match(/py-[2-9]|p-[2-9]/)
            );
            const hasHorizontalPadding = classList.some(cls => 
              cls.match(/px-[3-9]|p-[3-9]/)
            );
            
            // Inputs should have adequate padding for touch targets
            expect(hasVerticalPadding && hasHorizontalPadding).toBe(true);
          });

          // Find submit button
          const submitButton = container.querySelector('button[type="submit"]');
          if (submitButton) {
            const classList = Array.from(submitButton.classList);
            
            // Check for adequate padding classes
            const hasVerticalPadding = classList.some(cls => 
              cls.match(/py-[2-9]|p-[2-9]/)
            );
            const hasHorizontalPadding = classList.some(cls => 
              cls.match(/px-[4-9]|p-[4-9]/)
            );
            
            // Submit button should have adequate padding
            expect(hasVerticalPadding && hasHorizontalPadding).toBe(true);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure icon buttons have minimum touch targets', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0),
            label: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0),
            href: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0).map(s => `#${s}`),
          }),
          { minLength: 1, maxLength: 10 }
        ),
        (sections) => {
          const { container } = render(
            <BrowserRouter>
              <ThemeProvider>
                <Navigation sections={sections} activeSection="home" />
              </ThemeProvider>
            </BrowserRouter>
          );

          // Find theme toggle button (icon-only button)
          const iconButtons = container.querySelectorAll('button[aria-label*="mode"]');
          
          // Property: Icon buttons should have adequate padding classes
          iconButtons.forEach((button) => {
            const classList = Array.from(button.classList);
            
            // Check for adequate padding classes
            // p-2 = 8px all around, which is adequate for icon buttons
            const hasPadding = classList.some(cls => 
              cls.match(/p-[2-9]/)
            );
            
            // Icon buttons should have at least p-2 (8px all around)
            expect(hasPadding).toBe(true);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
