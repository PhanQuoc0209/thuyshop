"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Function to observe reveal-on-scroll elements
    const handleObserve = () => {
      const elements = document.querySelectorAll(".reveal-on-scroll:not(.revealed)");
      if (elements.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              // Once revealed, no need to re-observe
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      elements.forEach((el) => observer.observe(el));
      return observer;
    };

    // Small delay to ensure DOM is fully rendered
    const timeout = setTimeout(() => {
      const observer = handleObserve();
      return () => observer?.disconnect();
    }, 50);

    return () => clearTimeout(timeout);
  }, [pathname]);

  return null;
}
