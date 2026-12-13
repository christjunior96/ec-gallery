"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { scrollState } from "@/lib/scroll";

/** Weiches Scrollen mit Lenis, getaktet über den GSAP-Ticker. */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ anchors: true, lerp: 0.2, wheelMultiplier: 1.1 });
    lenisRef.current = lenis;
    lenis.on("scroll", (instance: Lenis) => {
      scrollState.velocity = instance.velocity;
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      scrollState.velocity = 0;
    };
  }, []);

  // Nach einem Seitenwechsel hat sich die Seitenhöhe geändert
  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
