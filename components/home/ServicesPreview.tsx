"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Trophy, Building2, Film, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_SERVICES = [
  {
    icon: Trophy,
    title: "Award Shows",
    description:
      "Gold-standard ceremonies that celebrate excellence with cinematic grandeur and meticulous production.",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "From global conferences to intimate leadership summits — professional events that inspire and connect.",
  },
  {
    icon: Film,
    title: "Stage Production",
    description:
      "World-class stage productions with cutting-edge AV, seamless choreography, and cinematic storytelling.",
  },
  {
    icon: Sparkles,
    title: "Luxury Décor",
    description:
      "Bespoke design that transforms any venue into a breathtaking world of unparalleled elegance.",
  },
];

export default function ServicesPreview() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-svc]", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.12,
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
      ref={ref}
      className="py-28 lg:py-40 px-6 lg:px-12 bg-[#050505] relative"
    >
      {/* Subtle top divider */}
      <div className="section-divider mb-0 absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 lg:mb-20">
          <div>
            <p
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-4"
              style={{ fontFamily: "var(--font-inter)" }}
              data-svc
            >
              What We Create
            </p>
            <h2
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-black text-[#F5F0E8] leading-[1.05]"
              style={{ fontFamily: "var(--font-playfair)" }}
              data-svc
            >
              Experiences Crafted<br />
              <span className="text-gradient-gold">for the Extraordinary</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="shrink-0 inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase text-[#C9A84C] hover:text-[#F0D080] transition-colors duration-300 group"
            style={{ fontFamily: "var(--font-inter)" }}
            data-svc
          >
            <span>All Services</span>
            <span className="h-px w-6 bg-current group-hover:w-10 transition-all duration-300" />
          </Link>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PREVIEW_SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={i}
                className="service-card border border-[#C9A84C]/12 p-8 lg:p-10 relative group"
                data-svc
              >
                {/* Gold corner accent */}
                <div className="absolute top-0 left-0 w-6 h-px bg-gradient-to-r from-[#C9A84C] to-transparent opacity-60" />
                <div className="absolute top-0 left-0 h-6 w-px bg-gradient-to-b from-[#C9A84C] to-transparent opacity-60" />

                <Icon
                  size={28}
                  className="text-[#C9A84C] mb-7 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3
                  className="text-lg font-bold text-[#F5F0E8] mb-4 tracking-wide"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-[13px] text-[#F5F0E8]/45 leading-[1.8]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {svc.description}
                </p>

                {/* Hover bottom accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
