import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

export interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  freezeOnceVisible?: boolean;
}

/**
 * Generic hook for detecting when an element enters the viewport
 * Useful for scroll-triggered animations and lazy loading
 * 
 * @param elementRef - React ref to the element to observe
 * @param options - IntersectionObserver options
 * @param options.threshold - Percentage of element visibility to trigger (0-1)
 * @param options.root - Root element for intersection (default: viewport)
 * @param options.rootMargin - Margin around root element
 * @param options.freezeOnceVisible - Stop observing after first intersection
 * @returns Object containing isIntersecting and IntersectionObserverEntry
 */
export function useIntersectionObserver(
  elementRef: RefObject<Element | null>,
  {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
  }: UseIntersectionObserverOptions = {}
): {
  isIntersecting: boolean;
  entry: IntersectionObserverEntry | undefined;
} {
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const [isIntersecting, setIsIntersecting] = useState(false);

  const frozen = freezeOnceVisible && isIntersecting;

  useEffect(() => {
    const element = elementRef.current;

    // Check if we're in a browser environment and element exists
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      !element ||
      frozen
    ) {
      return;
    }

    const observerCallback: IntersectionObserverCallback = ([entry]) => {
      setEntry(entry);
      setIsIntersecting(entry.isIntersecting);
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold,
      root,
      rootMargin,
    });

    observer.observe(element);

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, [elementRef, threshold, root, rootMargin, frozen]);

  return { isIntersecting, entry };
}
