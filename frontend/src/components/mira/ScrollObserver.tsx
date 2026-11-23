"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // IntersectionObserver to reveal elements as they enter viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            intersectionObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px 50px 0px",
      }
    );

    const observeUnrevealed = () => {
      const elements = document.querySelectorAll(".reveal-on-scroll:not(.revealed)");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If already within or above viewport, immediately reveal
        if (rect.top <= window.innerHeight + 50 && rect.bottom >= 0) {
          el.classList.add("revealed");
        } else {
          intersectionObserver.observe(el);
        }
      });
    };

    // Initial check
    observeUnrevealed();

    // MutationObserver to catch dynamically added items (e.g. category switch, search, tab change)
    const mutationObserver = new MutationObserver(() => {
      observeUnrevealed();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
