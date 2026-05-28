"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTABanner() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-cta]", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="py-28 lg:py-40 px-6 lg:px-12 relative overflow-hidden"
    >
      {/* Dark background with gold radial glow */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.07), transparent 70%)",
        }}
      />

      {/* Decorative horizontal lines */}
      <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/18 to-transparent" />
      <div className="absolute bottom-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/18 to-transparent" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-8" data-cta>
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A84C]/50" />
          <span
            className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Begin Your Journey
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A84C]/50" />
        </div>

        <h2
          className="text-[clamp(2.2rem,6vw,4.5rem)] font-black leading-[1.05] tracking-tight text-[#F5F0E8] mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
          data-cta
        >
          Ready to Create Something{" "}
          <span className="shimmer-text italic">Extraordinary?</span>
        </h2>

        <p
          className="text-[#F5F0E8]/45 text-base leading-relaxed mb-12 max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-inter)" }}
          data-cta
        >
          Let&apos;s bring your vision to life. From initial concept to flawless execution,
          we handle every detail so you can savour every moment.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" data-cta>
          <Link
            href="/contact"
            className="px-10 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:shadow-[0_0_35px_rgba(201,168,76,0.35)] hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a Consultation
          </Link>
          <Link
            href="/services"
            className="px-10 py-4 border border-[#C9A84C]/35 text-[#C9A84C] hover:text-[#F0D080] hover:border-[#C9A84C]/70 text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-300"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
