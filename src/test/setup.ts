import { expect, afterEach, beforeAll } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Initialize i18n for tests
i18n
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    resources: {
      en: {
        translation: {
          common: {
            navigation: {
              home: 'Home',
              about: 'About',
              skills: 'Skills',
              experience: 'Experience',
              projects: 'Projects',
              blog: 'Blog',
              contact: 'Contact',
              hero: 'Home',
            },
            buttons: {
              contactMe: 'Contact Me',
              viewResume: 'View Resume',
              learnMore: 'Learn More',
              viewAll: 'View All',
              submit: 'Submit',
              backToTop: 'Back to Top',
              readMore: 'Read More',
              viewCaseStudy: 'View Case Study',
            },
          },
          skills: {
            proficiency: 'Proficiency',
          },
          experience: {
            responsibilities: 'Responsibilities',
            achievements: 'Key Achievements',
          },
          projects: {
            technologies: 'Technologies',
            caseStudy: 'Case Study',
          },
          blog: {
            minRead: 'min read',
            readMore: 'Read More',
          },
          contact: {
            form: {
              name: 'Name',
              namePlaceholder: 'Your name',
              email: 'Email',
              emailPlaceholder: 'your.email@example.com',
              subject: 'Subject',
              subjectPlaceholder: 'What is this about?',
              message: 'Message',
              messagePlaceholder: 'Your message...',
              submit: 'Send Message',
              success: 'Thank you! Your message has been sent successfully.',
            },
            validation: {
              nameRequired: 'Name is required',
              emailRequired: 'Email is required',
              emailInvalid: 'Please enter a valid email',
              subjectRequired: 'Subject is required',
              messageRequired: 'Message is required',
            },
          },
        },
      },
    },
    interpolation: {
      escapeValue: false,
    },
  });

// Mock matchMedia for tests
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {}, // deprecated
      removeListener: () => {}, // deprecated
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => true,
    }),
  });
});

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Extend Vitest's expect with jest-dom matchers
expect.extend({});
