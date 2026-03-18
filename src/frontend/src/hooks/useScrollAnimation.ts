import { type RefObject, useEffect } from "react";

export function useScrollAnimation(
  ref: RefObject<HTMLElement | null>,
  callback?: () => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            if (callback) {
              callback();
            }
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, callback]);
}
