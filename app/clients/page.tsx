"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CLIENTS = [
  {
    name: "Apno Ka Bima",
    sector: "Insurance & Finance",
    description:
      "A trusted insurance provider committed to financial security and peace of mind across Rajasthan.",
    initial: "A",
  },
  {
    name: "Jaipur Homes",
    sector: "Real Estate",
    description:
      "Premium residential developments redefining luxury living and modern architecture in Jaipur.",
    initial: "J",
  },
  {
    name: "Bodytec",
    sector: "Fitness & Wellness",
    description:
      "Innovative fitness technology bringing next-generation wellness and EMS training experiences.",
    initial: "B",
  },
  {
    name: "Kezza",
    sector: "Retail",
    description:
      "Contemporary retail experiences curated with a focus on quality, design, and lifestyle.",
    initial: "K",
  },
  {
    name: "ICC Design",
    sector: "Interior Design",
    description:
      "Award-winning interior design studio transforming residential and commercial spaces.",
    initial: "I",
  },
  {
    name: "ISI",
    sector: "Industry & Manufacturing",
    description:
      "Industrial excellence and innovation driving growth and efficiency across multiple sectors.",
    initial: "I",
  },
  {
    name: "SRK Hospital",
    sector: "Healthcare",
    description:
      "Advanced multi-specialty healthcare facility committed to clinical excellence and patient care.",
    initial: "S",
  },
  {
    name: "Jaipur Green Developers",
    sector: "Sustainable Real Estate",
    description:
      "Sustainable, eco-conscious real estate development creating greener communities for tomorrow.",
    initial: "J",
  },
];

const MARQUEE_NAMES = [...CLIENTS.map((c) => c.name), ...CLIENTS.map((c) => c.name)];

export default function ClientsPage() {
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
        y: 50,
        duration: 0.9,
        stagger: 0.09,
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
      <section className="pt-40 pb-16 lg:pt-52 lg:pb-24 px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 30% 50%, rgba(201,168,76,0.05), transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10" data-hero>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Collaborations
            </span>
          </div>
          <h1
            className="text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F5F0E8] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-hero
          >
            Trusted<br />
            <span className="shimmer-text italic">Collaborations</span>
          </h1>
          <p
            className="text-[#F5F0E8]/52 text-lg font-light leading-relaxed max-w-xl mb-12"
            style={{ fontFamily: "var(--font-inter)" }}
            data-hero
          >
            Partners who chose excellence. Industry leaders who trust J.E.A.P to deliver
            extraordinary experiences for their most important occasions.
          </p>
          <div className="w-20 h-px bg-gradient-to-r from-[#C9A84C] to-transparent" data-hero />
        </div>
      </section>

      {/* ── Marquee ─────────────────────────────────────── */}
      <section className="py-12 bg-[#080808] border-y border-[#C9A84C]/8 overflow-hidden relative">
        <div className="overflow-hidden mb-4">
          <div className="marquee-track gap-12">
            {MARQUEE_NAMES.map((name, i) => (
              <div key={`r1-${i}`} className="flex items-center gap-8 shrink-0 pl-8">
                <span
                  className="text-sm tracking-[0.35em] uppercase text-[#F5F0E8]/28 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {name}
                </span>
                <span className="text-[#C9A84C]/20">✦</span>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track-reverse gap-12">
            {[...MARQUEE_NAMES].reverse().map((name, i) => (
              <div key={`r2-${i}`} className="flex items-center gap-8 shrink-0 pl-8">
                <span
                  className="text-sm tracking-[0.35em] uppercase text-[#F5F0E8]/18 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {name}
                </span>
                <span className="text-[#C9A84C]/15">✦</span>
              </div>
            ))}
          </div>
        </div>
        {/* Fade edges */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to right, #080808, transparent)" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-24 pointer-events-none"
          style={{ background: "linear-gradient(to left, #080808, transparent)" }}
        />
      </section>

      {/* ── Client Cards Grid ───────────────────────────── */}
      <section ref={gridRef} className="py-24 lg:py-36 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <p
            className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-14"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Our Partners
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="client-card border border-[#C9A84C]/10 p-8 relative group"
                data-card
              >
                {/* Monogram */}
                <div
                  className="w-12 h-12 border border-[#C9A84C]/20 flex items-center justify-center mb-8 group-hover:border-[#C9A84C]/50 transition-colors duration-300"
                >
                  <span
                    className="text-xl font-black text-gradient-gold"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {client.initial}
                  </span>
                </div>

                {/* Sector pill */}
                <div
                  className="text-[9px] tracking-[0.35em] uppercase text-[#C9A84C]/50 mb-3"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {client.sector}
                </div>

                <h3
                  className="text-[17px] font-bold text-[#F5F0E8] mb-4 leading-snug"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {client.name}
                </h3>
                <p
                  className="text-[13px] text-[#F5F0E8]/40 leading-[1.8]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {client.description}
                </p>

                {/* Bottom gold divider */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] group-hover:w-full transition-all duration-500" />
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
            Join Our Circle of Excellence
          </h2>
          <p
            className="text-[#F5F0E8]/45 mb-10 leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Partner with J.E.A.P for your next milestone event and experience the gold
            standard of event management firsthand.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-10 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505] text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
