"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "200+", label: "Events Produced" },
  { value: "50+", label: "Awards & Honours" },
  { value: "10+", label: "Years of Excellence" },
  { value: "100%", label: "Client Satisfaction" },
];

const PHILOSOPHY = [
  {
    num: "01",
    title: "Precision",
    description:
      "Every detail is meticulously orchestrated. From the first meeting to the final curtain call, nothing is left to chance. Flawless execution is not a goal — it is our baseline.",
  },
  {
    num: "02",
    title: "Vision",
    description:
      "We transform venues into worlds and events into immersive experiences that transcend the ordinary, leaving impressions that echo long after the last guest departs.",
  },
  {
    num: "03",
    title: "Excellence",
    description:
      "Gold-standard quality is not our aspiration — it is our foundation, our promise, and the uncompromising standard we uphold in every project we are privileged to undertake.",
  },
];

const SPECIALIZATIONS = [
  "Award Ceremonies & Gala Nights",
  "Corporate Events & Conferences",
  "Celebrity Management & Appearances",
  "Stage & Technical Production",
  "Luxury Event Décor & Styling",
  "Hosting, Emceeing & Coordination",
  "Architectural Lighting Design",
  "International & Multi-City Events",
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const philRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const specRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-phil]", {
        opacity: 0,
        y: 55,
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: { trigger: philRef.current, start: "top 76%", once: true },
      });
    }, philRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-journey]", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: journeyRef.current, start: "top 78%", once: true },
      });
    }, journeyRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-stat]", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: statsRef.current, start: "top 80%", once: true },
      });
    }, statsRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-spec]", {
        opacity: 0,
        x: -24,
        duration: 0.6,
        stagger: 0.055,
        ease: "power2.out",
        scrollTrigger: { trigger: specRef.current, start: "top 80%", once: true },
      });
    }, specRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen">

      {/* ── Page Hero ───────────────────────────────────── */}
      <section className="pt-40 pb-24 lg:pt-52 lg:pb-32 px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 20% 40%, rgba(201,168,76,0.05), transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10" data-hero>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Our Story
            </span>
          </div>
          <h1
            className="text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F5F0E8] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-hero
          >
            Crafting Experiences<br />
            <span className="shimmer-text italic">That Live Forever</span>
          </h1>
          <p
            className="text-[#F5F0E8]/52 text-lg font-light leading-relaxed max-w-2xl mb-12"
            style={{ fontFamily: "var(--font-inter)" }}
            data-hero
          >
            Founded in Jaipur, Rajasthan, J.E.A.P was born from a passion for perfection
            and a vision to redefine what luxury event management could truly be.
          </p>
          <div className="w-20 h-px bg-gradient-to-r from-[#C9A84C] to-transparent" data-hero />
        </div>
      </section>

      {/* ── Philosophy ──────────────────────────────────── */}
      <section ref={philRef} className="py-24 lg:py-36 px-6 lg:px-12 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-5"
            style={{ fontFamily: "var(--font-inter)" }}
            data-phil
          >
            Our Philosophy
          </p>
          <h2
            className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-[#F5F0E8] leading-tight mb-16"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-phil
          >
            The Foundation of Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-14">
            {PHILOSOPHY.map((item) => (
              <div key={item.num} className="border-l border-[#C9A84C]/18 pl-8" data-phil>
                <div
                  className="text-3xl font-black text-gradient-gold mb-5"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.num}
                </div>
                <h3
                  className="text-xl font-bold text-[#F5F0E8] mb-5 tracking-wide"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[13.5px] text-[#F5F0E8]/47 leading-[1.85]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Journey ─────────────────────────────────── */}
      <section ref={journeyRef} className="py-24 lg:py-36 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          <div>
            <p
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
              data-journey
            >
              Our Journey
            </p>
            <p
              className="text-[#F5F0E8]/60 leading-[1.95] mb-6 text-[15px]"
              style={{ fontFamily: "var(--font-inter)" }}
              data-journey
            >
              What began as a boutique event planning studio in Jaipur has grown into one
              of the region&apos;s most distinguished luxury event production companies.
              We built our reputation one extraordinary event at a time.
            </p>
            <p
              className="text-[#F5F0E8]/60 leading-[1.95] mb-6 text-[15px]"
              style={{ fontFamily: "var(--font-inter)" }}
              data-journey
            >
              Over the years, we have had the privilege of orchestrating award ceremonies,
              corporate galas, celebrity events, and international productions that have set
              new benchmarks for excellence across industries.
            </p>
            <p
              className="text-[#F5F0E8]/60 leading-[1.95] text-[15px]"
              style={{ fontFamily: "var(--font-inter)" }}
              data-journey
            >
              Today, J.E.A.P stands as a symbol of prestige — trusted by industry leaders,
              celebrated brands, and discerning clients who demand nothing less than perfection.
            </p>
          </div>

          {/* Quote panel */}
          <div className="relative" data-journey>
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.04), transparent)",
              }}
            />
            <div className="border border-[#C9A84C]/14 p-10 lg:p-14">
              <p
                className="text-xl lg:text-2xl font-light italic text-[#F5F0E8]/75 leading-[1.7]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;We don&apos;t simply plan events. We architect memories that echo
                through time.&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-[#C9A84C]/40 to-transparent" />
                <span
                  className="text-[9px] tracking-[0.45em] text-[#C9A84C] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  J.E.A.P
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────── */}
      <section
        ref={statsRef}
        className="py-20 lg:py-24 px-6 lg:px-12 bg-[#080808] border-y border-[#C9A84C]/8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-[#C9A84C]/10">
          {STATS.map((s) => (
            <div key={s.label} className="text-center py-4 lg:py-0" data-stat>
              <div
                className="text-5xl lg:text-6xl font-black text-gradient-gold mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {s.value}
              </div>
              <div
                className="text-[10px] tracking-[0.4em] text-[#F5F0E8]/35 uppercase"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Specializations ─────────────────────────────── */}
      <section ref={specRef} className="py-24 lg:py-36 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p
                className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-5"
                style={{ fontFamily: "var(--font-inter)" }}
                data-spec
              >
                What We Do
              </p>
              <h2
                className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-[#F5F0E8] leading-tight mb-8"
                style={{ fontFamily: "var(--font-playfair)" }}
                data-spec
              >
                Areas of Expertise
              </h2>
              <p
                className="text-[#F5F0E8]/48 leading-relaxed mb-10 text-[15px]"
                style={{ fontFamily: "var(--font-inter)" }}
                data-spec
              >
                From intimate luxury gatherings to grand international productions,
                our expertise spans the full spectrum of premium event management.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 px-8 py-3.5 border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#050505] hover:border-[#C9A84C] text-[11px] tracking-[0.25em] uppercase font-medium transition-all duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
                data-spec
              >
                View All Services
                <span>→</span>
              </Link>
            </div>
            <ul className="space-y-4">
              {SPECIALIZATIONS.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-4 text-[#F5F0E8]/55 hover:text-[#F5F0E8] transition-colors duration-300 group"
                  style={{ fontFamily: "var(--font-inter)" }}
                  data-spec
                >
                  <span className="w-6 h-px bg-gradient-to-r from-[#C9A84C] to-[#F0D080] shrink-0 group-hover:w-10 transition-all duration-300" />
                  <span className="text-[13.5px] tracking-wide">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-[#080808]">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#F5F0E8] mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ready to Begin?
          </h2>
          <p
            className="text-[#F5F0E8]/45 mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Let&apos;s discuss your vision and create something truly extraordinary together.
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
