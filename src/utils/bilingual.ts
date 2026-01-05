import type { BilingualContent, Language } from '../types';

/**
 * Get the content for the current language from a bilingual content object
 * If the content is a string, return it as-is
 * If the content is a BilingualContent object, return the content for the specified language
 */
export function getBilingualContent(
  content: string | BilingualContent,
  language: Language
): string {
  if (typeof content === 'string') {
    return content;
  }
  return content[language] || content.en;
}

/**
 * Check if content is bilingual
 */
export function isBilingualContent(
  content: string | BilingualContent
): content is BilingualContent {
  return typeof content === 'object' && 'en' in content && 'vi' in content;
}

/**
 * Format a date based on the current locale
 */
export function formatDate(date: Date, language: Language): string {
  return date.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format a number based on the current locale
 */
export function formatNumber(num: number, language: Language): string {
  return num.toLocaleString(language === 'vi' ? 'vi-VN' : 'en-US');
}
