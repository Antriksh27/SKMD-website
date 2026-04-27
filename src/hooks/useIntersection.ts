import { useEffect, useRef } from 'react';

export function useIntersection(className = 'visible', threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(className);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    const children = el.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    children.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, [className, threshold]);

  return ref;
}
