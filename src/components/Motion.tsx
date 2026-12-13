"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

/**
 * Enthüllt alle Elemente mit data-reveal, sobald sie ins Bild kommen:
 *   fade  – einblenden          (CSS)
 *   mask  – Vorhang nach oben   (CSS)
 *   lines – Text zeilenweise    (GSAP SplitText)
 * Eine Verzögerung in Sekunden lässt sich mit data-delay angeben.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")
    );
    if (!elements.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-in"));
      return;
    }

    gsap.registerPlugin(SplitText);
    const splits: SplitText[] = [];

    const reveal = (el: HTMLElement) => {
      const delay = Number(el.dataset.delay ?? 0);
      if (el.dataset.reveal !== "lines") {
        el.style.setProperty("--delay", `${delay}s`);
        el.classList.add("is-in");
        return;
      }
      splits.push(
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) => {
            el.classList.add("is-in");
            return gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.25,
              ease: "expo.out",
              stagger: 0.09,
              delay,
            });
          },
        })
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      splits.forEach((split) => split.revert());
    };
  }, [pathname]);

  return null;
}
