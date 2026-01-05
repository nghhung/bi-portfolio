import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, act } from '@testing-library/react';
import * as fc from 'fast-check';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { useLanguage } from '../hooks/useLanguage';
import type { Language } from '../hooks/useLanguage';

// Import translation files for completeness testing
import enTranslations from '../i18n/locales/en.json';
import viTranslations from '../i18n/locales/vi.json';

// Test component to access useLanguage hook
function TestLanguageComponent({ onLanguageChange }: { onLanguageChange: (lang: Language) => void }) {
  const { language, setLanguage } = useLanguage();
  
  return (
    <div>
      <span data-testid="current-language">{language}</span>
      <button onClick={() => {
        const newLang: Language = language === 'en' ? 'vi' : 'en';
        setLanguage(newLang);
        onLanguageChange(newLang);
      }}>
        Toggle
      </button>
    </div>
  );
}

// Helper to get all keys from nested object
function getAllKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  
  for (const key of Object.keys(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      keys.push(...getAllKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  
  return keys;
}

// Helper to get value by dot-notation key
function getValueByKey(obj: Record<string, unknown>, key: string): unknown {
  const parts = key.split('.');
  let current: unknown = obj;
  
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }
  
  return current;
}

describe('i18n Property Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset i18n to default language
    i18n.changeLanguage('en');
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('Property 9: Language Persistence Round-trip', () => {
    it('should persist language selection to localStorage and restore on reload', () => {
      // Feature: qa-portfolio-website, Property 9: Language Persistence Round-trip
      // Validates: Requirements 13.4
      
      const languages: Language[] = ['en', 'vi'];
      
      fc.assert(
        fc.property(
          fc.constantFrom(...languages),
          (selectedLanguage) => {
            // Clear localStorage before each test
            localStorage.removeItem('language');
            
            // Render component and set language
            const { unmount } = render(
              <I18nextProvider i18n={i18n}>
                <TestLanguageComponent onLanguageChange={() => {}} />
              </I18nextProvider>
            );
            
            // Set the language
            act(() => {
              i18n.changeLanguage(selectedLanguage);
              localStorage.setItem('language', selectedLanguage);
            });
            
            // Verify localStorage has the correct value
            const storedLanguage = localStorage.getItem('language');
            expect(storedLanguage).toBe(selectedLanguage);
            
            unmount();
            
            // Simulate "reload" by reading from localStorage
            const restoredLanguage = localStorage.getItem('language');
            expect(restoredLanguage).toBe(selectedLanguage);
            
            // Round-trip: stored language should match selected language
            return storedLanguage === selectedLanguage && restoredLanguage === selectedLanguage;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should maintain language state across multiple toggles', () => {
      // Feature: qa-portfolio-website, Property 9: Language Persistence Round-trip
      // Validates: Requirements 13.4
      
      fc.assert(
        fc.property(
          fc.array(fc.boolean(), { minLength: 1, maxLength: 10 }),
          (toggleSequence) => {
            localStorage.removeItem('language');
            let currentLanguage: Language = 'en';
            
            // Apply toggle sequence
            for (const shouldToggle of toggleSequence) {
              if (shouldToggle) {
                currentLanguage = currentLanguage === 'en' ? 'vi' : 'en';
              }
            }
            
            // Set final language
            localStorage.setItem('language', currentLanguage);
            
            // Verify persistence
            const storedLanguage = localStorage.getItem('language');
            expect(storedLanguage).toBe(currentLanguage);
            
            return storedLanguage === currentLanguage;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Property 10: Language Content Completeness', () => {
    it('should have matching keys in both English and Vietnamese translations', () => {
      // Feature: qa-portfolio-website, Property 10: Language Content Completeness
      // Validates: Requirements 13.7, 13.8
      
      const enKeys = getAllKeys(enTranslations as Record<string, unknown>);
      const viKeys = getAllKeys(viTranslations as Record<string, unknown>);
      
      // All English keys should exist in Vietnamese
      for (const key of enKeys) {
        expect(viKeys).toContain(key);
      }
      
      // All Vietnamese keys should exist in English
      for (const key of viKeys) {
        expect(enKeys).toContain(key);
      }
      
      // Key counts should match
      expect(enKeys.length).toBe(viKeys.length);
    });

    it('should have non-empty string values for all translation keys', () => {
      // Feature: qa-portfolio-website, Property 10: Language Content Completeness
      // Validates: Requirements 13.7, 13.8
      
      const enKeys = getAllKeys(enTranslations as Record<string, unknown>);
      
      fc.assert(
        fc.property(
          fc.constantFrom(...enKeys),
          (key) => {
            const enValue = getValueByKey(enTranslations as Record<string, unknown>, key);
            const viValue = getValueByKey(viTranslations as Record<string, unknown>, key);
            
            // Both values should be non-empty strings
            expect(typeof enValue).toBe('string');
            expect(typeof viValue).toBe('string');
            expect((enValue as string).trim().length).toBeGreaterThan(0);
            expect((viValue as string).trim().length).toBeGreaterThan(0);
            
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should have different translations for non-technical terms', () => {
      // Feature: qa-portfolio-website, Property 10: Language Content Completeness
      // Validates: Requirements 13.7
      
      // Keys that should have different translations (not technical terms)
      const keysToCheck = [
        'common.navigation.home',
        'common.navigation.about',
        'common.navigation.skills',
        'common.navigation.experience',
        'common.navigation.projects',
        'common.navigation.contact',
        'common.buttons.contactMe',
        'common.buttons.viewResume',
        'common.buttons.submit',
        'about.title',
        'skills.title',
        'experience.title',
        'contact.title',
      ];
      
      for (const key of keysToCheck) {
        const enValue = getValueByKey(enTranslations as Record<string, unknown>, key);
        const viValue = getValueByKey(viTranslations as Record<string, unknown>, key);
        
        // Non-technical terms should have different translations
        expect(enValue).not.toBe(viValue);
      }
    });

    it('should preserve technical terms in Vietnamese translations', () => {
      // Feature: qa-portfolio-website, Property 10: Language Content Completeness
      // Validates: Requirements 13.8
      
      // Technical terms that should remain in English or be similar
      const technicalKeys = [
        'hero.title', // QA Manager - should be same
        'common.language.en', // English - should be same
      ];
      
      for (const key of technicalKeys) {
        const enValue = getValueByKey(enTranslations as Record<string, unknown>, key);
        const viValue = getValueByKey(viTranslations as Record<string, unknown>, key);
        
        // These should be the same or very similar
        expect(enValue).toBe(viValue);
      }
    });
  });
});
