"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealOptions {
  stagger?: number;
  duration?: number;
  y?: number;
  delay?: number;
  ease?: string;
}

export function useGsapReveal<T extends HTMLElement = HTMLElement>(
  options: RevealOptions = {}
) {
  const {
    stagger = 0.08,
    duration = 0.9,
    y = 40,
    delay = 0,
    ease = "power3.out",
  } = options;

  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(
        "[data-reveal]",
        ref.current!
      );
      if (elements.length === 0) return;

      // GPU-friendly initial state — opacity + transform only
      gsap.set(elements, {
        opacity: 0,
        y,
        willChange: "transform, opacity",
      });

      ScrollTrigger.batch(elements, {
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger,
            duration,
            delay,
            ease,
            onComplete: () => {
              // Remove will-change after animation to free GPU memory
              gsap.set(batch, { willChange: "auto" });
            },
          }),
        start: "top 88%",
        once: true,
      });
    }, ref);

    return () => ctx.revert();
  }, [stagger, duration, y, delay, ease]);

  return ref;
}
