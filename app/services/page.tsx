"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Trophy,
  Building2,
  Star,
  Film,
  Calendar,
  Sparkles,
  Mic,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: "01",
    Icon: Trophy,
    title: "Award Shows",
    tagline: "Prestige. Glamour. Excellence.",
    description:
      "Gold-standard award ceremonies that celebrate achievement with cinematic grandeur. We design every element — from stage architecture to live production — to create moments that live in memory.",
    tags: ["Stage Design", "Live Production", "Entertainment"],
  },
  {
    id: "02",
    Icon: Building2,
    title: "Corporate Events",
    tagline: "Professional. Impactful. Memorable.",
    description:
      "From global conferences to annual leadership summits, we craft corporate events that inspire, connect, and leave lasting impressions on every attendee.",
    tags: ["Conferences", "Product Launches", "Galas"],
  },
  {
    id: "03",
    Icon: Star,
    title: "Celebrity Management",
    tagline: "Seamless talent coordination.",
    description:
      "Expert management of celebrity appearances, hospitality, and rider coordination. We ensure every moment reflects the stature of your talent and the prestige of your event.",
    tags: ["Talent Booking", "Hospitality", "Coordination"],
  },
  {
    id: "04",
    Icon: Film,
    title: "Stage Production",
    tagline: "Cinematic precision, every time.",
    description:
      "World-class stage productions powered by cutting-edge AV technology, seamless choreography, and a production team with decades of combined experience.",
    tags: ["AV & Visuals", "Choreography", "Technical Direction"],
  },
  {
    id: "05",
    Icon: Calendar,
    title: "Event Planning",
    tagline: "End-to-end excellence.",
    description:
      "Comprehensive event planning from initial concept to final execution. We manage every detail — logistics, timelines, vendors — so you can focus on what matters most.",
    tags: ["Concept Design", "Logistics", "Vendor Management"],
  },
  {
    id: "06",
    Icon: Sparkles,
    title: "Luxury Décor",
    tagline: "Spaces transformed into worlds.",
    description:
      "Bespoke décor design that transforms any venue into a breathtaking environment. Every element — floral, fabric, lighting — is curated for maximum visual impact.",
    tags: ["Floral Design", "Custom Styling", "Thematic Decor"],
  },
  {
    id: "07",
    Icon: Mic,
    title: "Hosting & Coordination",
    tagline: "Seamless moments, perfect flow.",
    description:
      "Professional hosts and event coordinators who ensure your event flows with grace, energy, and effortless precision — from opening ceremonies to closing acts.",
    tags: ["Emcee Services", "Script Writing", "Live Coordination"],
  },
  {
    id: "08",
    Icon: Zap,
    title: "Lighting & Production",
    tagline: "Atmosphere, crafted with light.",
    description:
      "Architectural lighting design and technical production that sets the perfect mood. From intimate ambient settings to large-scale dramatic lighting narratives.",
    tags: ["LED Systems", "Atmospheric Design", "Technical Setup"],
  },
];

export default function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLElement>(null);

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
      gsap.from("[data-card]", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen">

      {/* ── Page Hero ───────────────────────────────────── */}
      <section className="pt-40 pb-20 lg:pt-52 lg:pb-28 px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 70% 30%, rgba(201,168,76,0.05), transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10" data-hero>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              What We Offer
            </span>
          </div>
          <h1
            className="text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F5F0E8] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-hero
          >
            Our Services
          </h1>
          <p
            className="text-[#F5F0E8]/52 text-lg font-light leading-relaxed max-w-xl mb-12"
            style={{ fontFamily: "var(--font-inter)" }}
            data-hero
          >
            Every service we offer is executed with the same obsessive attention to detail
            that has made J.E.A.P the gold standard in luxury event management.
          </p>
          <div className="w-20 h-px bg-gradient-to-r from-[#C9A84C] to-transparent" data-hero />
        </div>
      </section>

      {/* ── Services Grid ───────────────────────────────── */}
      <section ref={gridRef} className="pb-28 lg:pb-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((svc) => {
              const { Icon } = svc;
              return (
                <div
                  key={svc.id}
                  className="service-card border border-[#C9A84C]/10 p-8 relative group flex flex-col"
                  data-card
                >
                  {/* Corner ornament */}
                  <div className="absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-[#C9A84C]/50 to-transparent" />
                  <div className="absolute top-0 left-0 h-8 w-px bg-gradient-to-b from-[#C9A84C]/50 to-transparent" />

                  {/* Number */}
                  <div
                    className="text-[10px] tracking-[0.4em] text-[#C9A84C]/40 font-medium mb-6 uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {svc.id}
                  </div>

                  <Icon
                    size={26}
                    className="text-[#C9A84C] mb-5 transition-transform duration-300 group-hover:scale-110 shrink-0"
                    strokeWidth={1.5}
                  />

                  <h3
                    className="text-[17px] font-bold text-[#F5F0E8] mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {svc.title}
                  </h3>
                  <p
                    className="text-[11px] tracking-[0.25em] uppercase text-[#C9A84C]/60 mb-5 italic"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {svc.tagline}
                  </p>
                  <p
                    className="text-[13px] text-[#F5F0E8]/42 leading-[1.8] flex-1 mb-7"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {svc.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 border border-[#C9A84C]/15 text-[#C9A84C]/50"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Hover bottom line */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] group-hover:w-full transition-all duration-500" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA strip ───────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 bg-[#080808] border-t border-[#C9A84C]/8">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#F5F0E8] mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Have a vision in mind?
          </h2>
          <p
            className="text-[#F5F0E8]/45 mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Tell us about your event and we&apos;ll craft the perfect proposal for you.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-10 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Get a Proposal
          </Link>
        </div>
      </section>
    </div>
  );
}
