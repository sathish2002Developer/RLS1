import { useEffect, useRef } from 'react';

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Handle wow elements with data-wow-delay
            section.querySelectorAll('.wow').forEach((el) => {
              const delayAttr = el.getAttribute('data-wow-delay');
              const delay = delayAttr ? parseFloat(delayAttr) * 1000 : 0;
              if (delay > 0) {
                setTimeout(() => el.classList.add('animated'), delay);
              } else {
                el.classList.add('animated');
              }
            });

            // Handle text character animations
            section.querySelectorAll('.text-anime-style-3').forEach((el) => {
              el.classList.add('animated');
            });

            // Handle image reveal animations
            section.querySelectorAll('.image-anime').forEach((el) => {
              const delayAttr = el.getAttribute('data-wow-delay');
              const delay = delayAttr ? parseFloat(delayAttr) * 1000 : 0;
              if (delay > 0) {
                setTimeout(() => el.classList.add('revealed'), delay);
              } else {
                el.classList.add('revealed');
              }
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return ref;
}