"use client";

import { useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ChevronDown, Sparkles } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

// Dynamically import the WebGL scene to avoid SSR
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroSection() {
  const router = useRouter();
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Track normalised mouse for the R3F scene (no setState — no re-renders)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // GSAP cinematic intro — runs once on mount
  useEffect(() => {
    if (!contentRef.current) return;

    const els = contentRef.current.querySelectorAll("[data-hero]");
    gsap.set(els, { opacity: 0, y: 30 });
    gsap.to(els, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.25,
      onComplete: () => gsap.set(els, { willChange: "auto" }),
    });
  }, []);

  const handleScrollDown = useCallback(
    () => scrollToSection("#intro"),
    []
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
      aria-label="Hero"
    >
      {/* Layered background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F2C] via-[#060810] to-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(201,168,76,0.06),transparent)]" />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='512' height='512' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
        aria-hidden="true"
      />

      {/* WebGL particle scene */}
      <HeroScene mouseRef={mouseRef} />

      {/* Corner ornaments */}
      <div className="absolute top-[72px] left-14 w-20 h-20 pointer-events-none opacity-25" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-px bg-[#C9A84C]" />
        <div className="absolute top-0 left-0 h-full w-px bg-[#C9A84C]" />
        <div className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C9A84C] -translate-x-px -translate-y-px" />
      </div>
      <div className="absolute top-[72px] right-14 w-20 h-20 pointer-events-none opacity-25" aria-hidden="true">
        <div className="absolute top-0 right-0 w-full h-px bg-[#C9A84C]" />
        <div className="absolute top-0 right-0 h-full w-px bg-[#C9A84C]" />
        <div className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-[#C9A84C] translate-x-px -translate-y-px" />
      </div>
      {/* Vertical centre line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-px w-px h-[28vh] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.25))" }}
        aria-hidden="true"
      />

      {/* Main content */}
      <div ref={contentRef} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-heading badge */}
        <div data-hero className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span
            className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase font-medium flex items-center gap-2"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <Sparkles size={10} className="text-[#F0D080]" />
            Premium Event Management
            <Sparkles size={10} className="text-[#F0D080]" />
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </div>

        {/* Brand name */}
        <div data-hero>
          <h1
            className="text-[clamp(3rem,10vw,7.5rem)] font-black leading-[0.88] tracking-tight mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <span className="block text-[#F5F0E8]">JEEN</span>
            <span className="block shimmer-text">EVENTZ</span>
          </h1>
        </div>

        {/* Monogram */}
        <div data-hero className="flex justify-center items-center gap-4 my-5">
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#C9A84C]/35" />
          <span
            className="text-sm tracking-[0.8em] text-[#C9A84C]/55 uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            & PLANNERS
          </span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#C9A84C]/35" />
        </div>

        {/* Tagline */}
        <p
          data-hero
          className="text-[clamp(0.85rem,2.2vw,1.3rem)] text-[#F5F0E8]/55 font-light tracking-[0.22em] uppercase mb-11 max-w-2xl mx-auto italic"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          &ldquo;Crafting Prestigious Experiences&rdquo;
        </p>

        {/* CTAs */}
        <div data-hero className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => router.push("/services")}
            className="group relative px-10 py-4 overflow-hidden transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] transition-opacity duration-500" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#F0D080] to-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span
              className="relative z-10 text-[11px] tracking-[0.3em] text-[#050505] font-bold uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Explore Our Services
            </span>
          </button>

          <button
            onClick={() => router.push("/contact")}
            className="group px-10 py-4 border border-[#C9A84C]/40 hover:border-[#C9A84C] text-[#C9A84C] hover:text-[#F0D080] text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a Consultation
          </button>
        </div>

        {/* Micro stats */}
        <div
          data-hero
          className="flex items-center justify-center gap-8 mt-14 pt-9 border-t border-[#C9A84C]/8"
        >
          {[
            { num: "200+", label: "Events" },
            { num: "50+", label: "Awards" },
            { num: "10+", label: "Years" },
            { num: "100%", label: "Premium" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-xl font-bold text-gradient-gold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {num}
              </div>
              <div
                className="text-[9px] tracking-[0.3em] text-[#F5F0E8]/35 uppercase mt-0.5"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#C9A84C]/40 hover:text-[#C9A84C] transition-colors duration-300"
        onClick={handleScrollDown}
        aria-label="Scroll down"
        style={{ opacity: 0, animation: "fadeInUp 0.8s ease 1.8s forwards" }}
      >
        <span
          className="text-[9px] tracking-[0.4em] uppercase"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Scroll
        </span>
        <ChevronDown size={18} className="animate-bounce" style={{ animationDuration: "1.5s" }} />
      </button>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />

      {/* Inline keyframe for scroll cue */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </section>
  );
}
