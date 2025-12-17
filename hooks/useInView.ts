import { useEffect, useRef, useState } from "react";

interface UseInViewOptions extends IntersectionObserverInit {
  triggerOnce?: boolean;
}

/**
 * Hook to detect when an element enters the viewport
 * @param options - IntersectionObserver options + triggerOnce flag
 * @returns ref to attach to element and isInView boolean
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  options: UseInViewOptions = {}
) {
  const { triggerOnce = true, threshold = 0.1, ...observerOptions } = options;
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // If reduced motion, skip animation triggers
    if (prefersReducedMotion) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, ...observerOptions }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, triggerOnce, observerOptions.root, observerOptions.rootMargin]);

  return { ref, isInView };
}
