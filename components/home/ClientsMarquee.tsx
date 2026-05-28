"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CLIENTS = [
  "Apno Ka Bima",
  "Jaipur Homes",
  "Bodytec",
  "Kezza",
  "ICC Design",
  "ISI",
  "SRK Hospital",
  "Jaipur Green Developers",
];

// Duplicate for seamless loop
const MARQUEE_ITEMS = [...CLIENTS, ...CLIENTS];

function MarqueeItem({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-8 shrink-0">
      <span
        className="text-sm tracking-[0.35em] uppercase text-[#F5F0E8]/30 hover:text-[#C9A84C]/70 transition-colors duration-300 whitespace-nowrap"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {name}
      </span>
      <span className="text-[#C9A84C]/20 text-xs">✦</span>
    </div>
  );
}

export default function ClientsMarquee() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-marquee-header]", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 bg-[#060606] relative overflow-hidden"
    >
      {/* Top / bottom gradient masks */}
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="section-divider absolute bottom-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-14" data-marquee-header>
        <p
          className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-4"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Trusted By
        </p>
        <h2
          className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#F5F0E8]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Industry Leaders
        </h2>
      </div>

      {/* Row 1 — left to right */}
      <div className="overflow-hidden mb-5">
        <div className="marquee-track gap-12">
          {MARQUEE_ITEMS.map((name, i) => (
            <MarqueeItem key={`r1-${i}`} name={name} />
          ))}
        </div>
      </div>

      {/* Row 2 — right to left */}
      <div className="overflow-hidden">
        <div className="marquee-track-reverse gap-12">
          {[...MARQUEE_ITEMS].reverse().map((name, i) => (
            <MarqueeItem key={`r2-${i}`} name={name} />
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-32 pointer-events-none"
        style={{ background: "linear-gradient(to right, #060606, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-32 pointer-events-none"
        style={{ background: "linear-gradient(to left, #060606, transparent)" }}
      />
    </section>
  );
}
