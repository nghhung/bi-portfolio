import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import * as fc from 'fast-check';
import { ThemeProvider, useTheme } from './useTheme';
import type { Theme } from '../types';

describe('useTheme', () => {
  // Mock matchMedia
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    
    // Mock window.matchMedia
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  /**
   * Feature: qa-portfolio-website, Property 5: Theme Persistence Round-trip
   * Validates: Requirements 8.3
   * 
   * For any theme value ('light' or 'dark') set by the user, storing to localStorage
   * and then retrieving SHALL return the same theme value. Additionally, on page reload,
   * the theme SHALL be restored from localStorage.
   */
  it('should persist theme to localStorage and retrieve it correctly (round-trip)', () => {
    fc.assert(
      fc.property(
        fc.constantFrom<Theme>('light', 'dark'),
        (themeValue) => {
          // Clear localStorage before each iteration
          localStorage.clear();
          
          // First render: set the theme
          const { result: result1, unmount: unmount1 } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
          });

          // Set the theme value
          act(() => {
            result1.current.setTheme(themeValue);
          });

          // Verify it was set correctly in the hook
          expect(result1.current.theme).toBe(themeValue);

          // Verify it was persisted to localStorage
          const storedValue = localStorage.getItem('theme');
          expect(storedValue).toBe(JSON.stringify(themeValue));

          // Unmount to simulate page unload
          unmount1();

          // Second render: simulate page reload by creating a new hook instance
          const { result: result2, unmount: unmount2 } = renderHook(() => useTheme(), {
            wrapper: ThemeProvider,
          });

          // Verify the theme was restored from localStorage
          expect(result2.current.theme).toBe(themeValue);

          // Verify the theme class was applied to document
          expect(document.documentElement.classList.contains(themeValue)).toBe(true);

          // Cleanup
          unmount2();
          localStorage.clear();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should toggle between light and dark themes', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    const initialTheme = result.current.theme;

    act(() => {
      result.current.toggleTheme();
    });

    const expectedTheme = initialTheme === 'light' ? 'dark' : 'light';
    expect(result.current.theme).toBe(expectedTheme);
  });

  it('should apply theme class to document root', async () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    act(() => {
      result.current.setTheme('dark');
    });

    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(document.documentElement.classList.contains('light')).toBe(false);
    });

    act(() => {
      result.current.setTheme('light');
    });

    await waitFor(() => {
      expect(document.documentElement.classList.contains('light')).toBe(true);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
  });

  it('should throw error when useTheme is used outside ThemeProvider', () => {
    expect(() => {
      renderHook(() => useTheme());
    }).toThrow('useTheme must be used within a ThemeProvider');
  });
});
