"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "J.E.A.P transformed our annual gala into an experience that exceeded every expectation. The attention to detail, the seamless execution, and the sheer elegance they brought to every element was absolutely extraordinary. Truly the gold standard in event management.",
    author: "Rajesh Kumar",
    title: "Managing Director",
    company: "Apno Ka Bima",
    initial: "R",
  },
  {
    quote:
      "From the very first consultation to the final curtain call, the JEAP team delivered a world-class corporate event that left our clients and partners in absolute awe. Professional, creative, and completely dedicated — they are in a class of their own.",
    author: "Priya Sharma",
    title: "Director of Operations",
    company: "Jaipur Homes",
    initial: "P",
  },
  {
    quote:
      "The celebrity management expertise that J.E.A.P brought to our product launch was unmatched. Every detail — from talent coordination to hospitality — was handled with exceptional professionalism and grace that elevated our entire brand presence.",
    author: "Ankit Gupta",
    title: "Head of Marketing",
    company: "Bodytec",
    initial: "A",
  },
  {
    quote:
      "The stage production for our design awards ceremony was absolutely cinematic. Every moment felt intentional, every element premium, every transition flawless. J.E.A.P set a new benchmark for what award shows should look and feel like.",
    author: "Meena Joshi",
    title: "Creative Director",
    company: "ICC Design",
    initial: "M",
  },
  {
    quote:
      "Professional, creative, and completely dedicated to excellence. Working with J.E.A.P for our hospital's annual gala set a new standard for what we thought event management could achieve. An experience our guests are still talking about.",
    author: "Dr. Anil Verma",
    title: "Director",
    company: "SRK Hospital",
    initial: "A",
  },
];

export default function TestimonialsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero]", {
        opacity: 0,
        y: 45,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.15,
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const animateTo = useCallback((index: number) => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      opacity: 0,
      y: 20,
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setActive(index);
        gsap.fromTo(
          card,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
        );
      },
    });
  }, []);

  const next = useCallback(() => {
    animateTo((active + 1) % TESTIMONIALS.length);
  }, [active, animateTo]);

  const prev = useCallback(() => {
    animateTo((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, [active, animateTo]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [paused, next]);

  const current = TESTIMONIALS[active];

  return (
    <div ref={pageRef} className="min-h-screen">

      {/* ── Page Hero ───────────────────────────────────── */}
      <section className="pt-40 pb-16 lg:pt-52 lg:pb-20 px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(201,168,76,0.05), transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10" data-hero>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Client Voices
            </span>
          </div>
          <h1
            className="text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F5F0E8] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-hero
          >
            What Our<br />
            <span className="shimmer-text italic">Clients Say</span>
          </h1>
          <p
            className="text-[#F5F0E8]/52 text-lg font-light leading-relaxed max-w-xl"
            style={{ fontFamily: "var(--font-inter)" }}
            data-hero
          >
            The measure of our success is not just the events we create — it's the words
            of those who experienced them.
          </p>
        </div>
      </section>

      {/* ── Carousel ────────────────────────────────────── */}
      <section className="py-24 lg:py-36 px-6 lg:px-12 bg-[#080808]">
        <div className="max-w-5xl mx-auto">

          {/* Card */}
          <div
            ref={cardRef}
            className="relative border border-[#C9A84C]/12 p-12 lg:p-20 mb-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-10 h-px bg-gradient-to-r from-[#C9A84C]/60 to-transparent" />
            <div className="absolute top-0 left-0 h-10 w-px bg-gradient-to-b from-[#C9A84C]/60 to-transparent" />
            <div className="absolute bottom-0 right-0 w-10 h-px bg-gradient-to-l from-[#C9A84C]/60 to-transparent" />
            <div className="absolute bottom-0 right-0 h-10 w-px bg-gradient-to-t from-[#C9A84C]/60 to-transparent" />

            {/* Quote mark */}
            <div
              className="text-8xl font-black text-gradient-gold leading-none mb-8 select-none"
              style={{ fontFamily: "var(--font-playfair)" }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            {/* Quote */}
            <p
              className="text-xl lg:text-2xl text-[#F5F0E8]/80 font-light italic leading-[1.65] mb-12"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {current.quote}
            </p>

            {/* Author */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 border border-[#C9A84C]/30 flex items-center justify-center shrink-0">
                <span
                  className="text-lg font-black text-gradient-gold"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {current.initial}
                </span>
              </div>
              <div>
                <div
                  className="text-[#F5F0E8] font-semibold text-sm tracking-wider"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {current.author}
                </div>
                <div
                  className="text-[11px] text-[#C9A84C]/60 tracking-[0.25em] uppercase mt-0.5"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {current.title} — {current.company}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => animateTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "transition-all duration-300",
                    i === active
                      ? "w-7 h-px bg-gradient-to-r from-[#C9A84C] to-[#F0D080]"
                      : "w-2.5 h-px bg-[#F5F0E8]/20 hover:bg-[#C9A84C]/40"
                  )}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C]/60 hover:text-[#F0D080] hover:border-[#C9A84C]/50 transition-all duration-300"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C]/60 hover:text-[#F0D080] hover:border-[#C9A84C]/50 transition-all duration-300"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── All testimonials list ────────────────────────── */}
      <section className="py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-14"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            All Testimonials
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className={cn(
                  "border p-8 transition-all duration-300",
                  i === active
                    ? "border-[#C9A84C]/35 bg-[#C9A84C]/3"
                    : "border-[#C9A84C]/8 hover:border-[#C9A84C]/25"
                )}
              >
                <p
                  className="text-[13.5px] text-[#F5F0E8]/55 leading-[1.85] italic mb-7"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  &ldquo;{t.quote.substring(0, 140)}…&rdquo;
                </p>
                <div className="border-t border-[#C9A84C]/10 pt-5">
                  <div
                    className="text-[#F5F0E8]/80 text-sm font-semibold"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {t.author}
                  </div>
                  <div
                    className="text-[10px] text-[#C9A84C]/50 tracking-[0.25em] uppercase mt-1"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-[#080808] border-t border-[#C9A84C]/8">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#F5F0E8] mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Your Story, Next
          </h2>
          <p
            className="text-[#F5F0E8]/45 mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Join the growing list of clients who trusted J.E.A.P with their most
            important moments — and were never disappointed.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-10 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
