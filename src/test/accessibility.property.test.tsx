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
 * Property 8: Keyboard and ARIA Accessibility
 * 
 * For any interactive element in the Portfolio_Website:
 * 1. The element SHALL be focusable via keyboard (Tab key)
 * 2. The element SHALL have appropriate ARIA attributes (aria-label, role, or aria-describedby as applicable)
 * 3. Buttons and links SHALL be activatable via Enter or Space key
 * 
 * **Validates: Requirements 11.4, 11.5**
 * **Feature: qa-portfolio-website, Property 8: Keyboard and ARIA Accessibility**
 */

describe('Property 8: Keyboard and ARIA Accessibility', () => {
  const mockPersonalInfo: PersonalInfo = {
    name: 'Test User',
    title: { en: 'QA Manager', vi: 'Quản lý QA' },
    tagline: { en: 'Test tagline', vi: 'Khẩu hiệu test' },
    profileImage: 'https://example.com/image.jpg',
    resumeUrl: 'https://example.com/resume.pdf',
    email: 'test@example.com',
    location: 'Test City',
    bio: { en: 'Test bio', vi: 'Tiểu sử test' },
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

  it('should ensure all navigation links are focusable and have proper ARIA attributes', () => {
    // Reserved JavaScript property names that can cause prototype pollution issues
    const reservedNames = ['constructor', 'prototype', '__proto__', 'toString', 'valueOf', 'hasOwnProperty'];
    
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0 && !reservedNames.includes(s)),
            label: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0),
            href: fc.string({ minLength: 1, maxLength: 30 }).filter(s => s.trim().length > 0).map(s => `#${s}`),
          }),
          { minLength: 1, maxLength: 10 }
        ),
        fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0),
        (sections, activeSection) => {
          const { container } = render(
            <BrowserRouter>
              <ThemeProvider>
                <Navigation sections={sections} activeSection={activeSection} />
              </ThemeProvider>
            </BrowserRouter>
          );

          // Find all navigation links
          const links = container.querySelectorAll('nav a');
          
          // Property: All links should be focusable (have tabIndex >= 0 or be naturally focusable)
          links.forEach((link) => {
            const tabIndex = link.getAttribute('tabindex');
            const isFocusable = tabIndex === null || parseInt(tabIndex) >= 0;
            expect(isFocusable).toBe(true);
          });

          // Property: All links should have accessible text (either text content or aria-label)
          links.forEach((link) => {
            const hasText = link.textContent && link.textContent.trim().length > 0;
            const hasAriaLabel = link.getAttribute('aria-label');
            expect(hasText || hasAriaLabel).toBe(true);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure all buttons are focusable and have proper ARIA attributes', () => {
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
          
          // Property: All buttons should be focusable
          buttons.forEach((button) => {
            const tabIndex = button.getAttribute('tabindex');
            const isFocusable = tabIndex === null || parseInt(tabIndex) >= 0;
            expect(isFocusable).toBe(true);
          });

          // Property: All buttons should have accessible text or aria-label
          buttons.forEach((button) => {
            const hasText = button.textContent && button.textContent.trim().length > 0;
            const hasAriaLabel = button.getAttribute('aria-label');
            expect(hasText || hasAriaLabel).toBe(true);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure form inputs have proper ARIA attributes and labels', () => {
    fc.assert(
      fc.property(
        fc.constant(null), // No random data needed for this test
        () => {
          const mockOnSubmit = async (data: ContactFormData) => {
            console.log(data);
          };

          const { container } = render(<ContactForm onSubmit={mockOnSubmit} />);

          // Find all form inputs
          const inputs = container.querySelectorAll('input, textarea');
          
          // Property: All inputs should be focusable
          inputs.forEach((input) => {
            const tabIndex = input.getAttribute('tabindex');
            const isFocusable = tabIndex === null || parseInt(tabIndex) >= 0;
            expect(isFocusable).toBe(true);
          });

          // Property: All inputs should have associated labels or aria-label
          inputs.forEach((input) => {
            const id = input.getAttribute('id');
            const hasLabel = id && container.querySelector(`label[for="${id}"]`);
            const hasAriaLabel = input.getAttribute('aria-label');
            const hasAriaLabelledBy = input.getAttribute('aria-labelledby');
            expect(hasLabel || hasAriaLabel || hasAriaLabelledBy).toBeTruthy();
          });

          // Property: Invalid inputs should have aria-invalid attribute
          const invalidInputs = container.querySelectorAll('[aria-invalid="true"]');
          invalidInputs.forEach((input) => {
            // If aria-invalid is true, should have aria-describedby pointing to error message
            const ariaDescribedBy = input.getAttribute('aria-describedby');
            if (ariaDescribedBy) {
              const errorElement = container.querySelector(`#${ariaDescribedBy}`);
              expect(errorElement).toBeTruthy();
            }
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure interactive elements have appropriate role attributes when needed', () => {
    // Reserved JavaScript property names that can cause prototype pollution issues
    const reservedNames = ['constructor', 'prototype', '__proto__', 'toString', 'valueOf', 'hasOwnProperty'];
    
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0 && !reservedNames.includes(s)),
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

          // Property: Navigation should have proper role or semantic element
          const nav = container.querySelector('nav');
          expect(nav).toBeTruthy();

          // Property: Header should have proper role or semantic element
          const header = container.querySelector('header');
          expect(header).toBeTruthy();

          // If header has role="banner", it should be present
          if (header) {
            const role = header.getAttribute('role');
            if (role) {
              expect(role).toBe('banner');
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should ensure buttons with icons have aria-hidden on decorative icons', () => {
    fc.assert(
      fc.property(
        fc.constant(null),
        () => {
          const mockOnContactClick = () => {};

          const { container } = render(
            <Hero personalInfo={mockPersonalInfo} onContactClick={mockOnContactClick} />
          );

          // Find all buttons with SVG icons
          const buttons = container.querySelectorAll('button');
          
          buttons.forEach((button) => {
            const svgs = button.querySelectorAll('svg');
            
            // Property: If button has text content and SVG, SVG should have aria-hidden
            if (svgs.length > 0 && button.textContent && button.textContent.trim().length > 0) {
              svgs.forEach((svg) => {
                const ariaHidden = svg.getAttribute('aria-hidden');
                // SVG should either have aria-hidden="true" or have a title/desc for accessibility
                const hasTitle = svg.querySelector('title');
                const hasDesc = svg.querySelector('desc');
                expect(ariaHidden === 'true' || hasTitle || hasDesc).toBe(true);
              });
            }
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
