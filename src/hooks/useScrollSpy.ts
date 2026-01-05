import { useState, useEffect } from 'react';

export interface UseScrollSpyOptions {
  sectionIds: string[];
  offset?: number;
}

/**
 * Custom hook to track which section is currently active based on scroll position
 * Uses IntersectionObserver for performance
 * 
 * @param options - Configuration options
 * @param options.sectionIds - Array of section IDs to observe
 * @param options.offset - Offset from top in pixels (default: 100)
 * @returns The ID of the currently active section
 */
export function useScrollSpy({ sectionIds, offset = 100 }: UseScrollSpyOptions): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    // Map to store intersection ratios for each section
    const sectionRatios = new Map<string, number>();

    // Create IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        // Update the intersection ratios
        entries.forEach((entry) => {
          const sectionId = entry.target.id;
          if (sectionId) {
            sectionRatios.set(sectionId, entry.intersectionRatio);
          }
        });

        // Find the section with the highest intersection ratio
        let maxRatio = 0;
        let mostVisibleSection = activeSection;

        sectionRatios.forEach((ratio, sectionId) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            mostVisibleSection = sectionId;
          }
        });

        // Update active section if we found a visible section
        if (maxRatio > 0) {
          setActiveSection(mostVisibleSection);
        }
      },
      {
        // Root margin creates an offset from the top
        rootMargin: `-${offset}px 0px -50% 0px`,
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      }
    );

    // Observe all sections
    const sections: Element[] = [];
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        sections.push(element);
        observer.observe(element);
        // Initialize the ratio map
        sectionRatios.set(id, 0);
      }
    });

    // Cleanup
    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
      observer.disconnect();
    };
  }, [sectionIds, offset, activeSection]);

  return activeSection;
}
