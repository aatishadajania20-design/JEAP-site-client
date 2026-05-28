"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: "200+", label: "Events Produced" },
  { value: "50+", label: "Industry Awards" },
  { value: "10+", label: "Years of Excellence" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function IntroStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-intro]", {
        opacity: 0,
        y: 50,
        duration: 1.1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intro"
      ref={ref}
      className="py-28 lg:py-40 px-6 lg:px-12 bg-[#060606] relative overflow-hidden"
    >
      {/* Ambient gold glow — top right */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.05), transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-start">

          {/* Left — Statement */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-10" data-intro>
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
              <span
                className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase font-medium"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                About J.E.A.P
              </span>
            </div>

            <h2
              className="text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1.05] tracking-tight text-[#F5F0E8] mb-8"
              style={{ fontFamily: "var(--font-playfair)" }}
              data-intro
            >
              We don&apos;t simply plan events.{" "}
              <span className="shimmer-text italic">
                We architect memories.
              </span>
            </h2>

            <p
              className="text-[#F5F0E8]/52 leading-[1.9] mb-5 text-[15px]"
              style={{ fontFamily: "var(--font-inter)" }}
              data-intro
            >
              Jeen Eventz and Planners was founded with a singular obsession: to transform
              every event into an extraordinary experience. From intimate luxury galas to
              grand international award ceremonies, every detail we touch is elevated to art.
            </p>
            <p
              className="text-[#F5F0E8]/52 leading-[1.9] mb-12 text-[15px]"
              style={{ fontFamily: "var(--font-inter)" }}
              data-intro
            >
              We combine meticulous precision with bold creative vision — the result is an
              experience your guests will carry with them long after the final curtain falls.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-[#C9A84C] hover:text-[#F0D080] transition-colors duration-300 group"
              style={{ fontFamily: "var(--font-inter)" }}
              data-intro
            >
              <span>Our Story</span>
              <span className="h-px w-6 bg-current group-hover:w-10 transition-all duration-300" />
            </Link>
          </div>

          {/* Right — Stats */}
          <div className="lg:col-span-2" data-intro>
            <div className="border-l border-[#C9A84C]/15 pl-8 lg:pl-12 space-y-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div
                    className="text-4xl lg:text-5xl font-black text-gradient-gold mb-1"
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
          </div>
        </div>
      </div>
    </section>
  );
}
