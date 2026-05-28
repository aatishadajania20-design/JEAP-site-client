"use client";

import { useRef } from "react";
import { ZoomIn } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { scrollToSection } from "@/lib/scroll";

const galleryItems = [
  { seed: "jeap-gallery-1", label: "Gala Awards Night 2024", span: "col-span-1 row-span-1" },
  { seed: "jeap-gallery-2", label: "Celebrity Spotlight",     span: "col-span-1 row-span-2" },
  { seed: "jeap-gallery-3", label: "Corporate Summit",        span: "col-span-1 row-span-1" },
  { seed: "jeap-gallery-4", label: "Red Carpet Evening",      span: "col-span-2 row-span-1" },
  { seed: "jeap-gallery-5", label: "Award Ceremony",          span: "col-span-1 row-span-1" },
  { seed: "jeap-gallery-6", label: "Stage Production",        span: "col-span-1 row-span-1" },
  { seed: "jeap-gallery-7", label: "Luxury Decor Setup",      span: "col-span-1 row-span-1" },
];

export default function GallerySection() {
  const sectionRef = useGsapReveal<HTMLElement>({ stagger: 0.07, y: 30 });

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-gradient-to-b from-[#0A0F2C] to-[#050505] overflow-hidden"
      aria-label="Event Gallery"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <div data-reveal className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
              Our Portfolio
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F5F0E8] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Moments We&apos;ve{" "}
            <span className="text-gradient-gold italic">Crafted</span>
          </h2>
          <p data-reveal className="text-[#F5F0E8]/48 max-w-xl mx-auto text-base" style={{ fontFamily: "var(--font-inter)" }}>
            A curated showcase of our most prestigious productions and extraordinary experiences.
          </p>
        </div>

        {/* Masonry grid — CSS transform hover only, no JS */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[210px]">
          {galleryItems.map((item) => (
            <div
              key={item.seed}
              data-reveal
              className={`${item.span} relative overflow-hidden group min-h-[140px]`}
            >
              {/* Image — CSS transform on hover (GPU) */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.06]" style={{ willChange: "transform" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://picsum.photos/seed/${item.seed}/800/600`}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Static dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/25 to-transparent" />

              {/* Gold tint on hover — opacity only (GPU) */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "linear-gradient(135deg,rgba(201,168,76,0.1),rgba(240,208,128,0.05))" }}
              />

              {/* Border */}
              <div className="absolute inset-0 border border-[#C9A84C]/8 group-hover:border-[#C9A84C]/40 transition-colors duration-400 pointer-events-none" />

              {/* Label */}
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <p className="text-[10px] tracking-[0.2em] text-[#F0D080] uppercase font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                  {item.label}
                </p>
                <div className="w-7 h-7 border border-[#C9A84C]/40 flex items-center justify-center">
                  <ZoomIn size={12} className="text-[#C9A84C]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-reveal className="text-center mt-12">
          <p className="text-[#F5F0E8]/35 text-sm tracking-wider mb-5" style={{ fontFamily: "var(--font-dm)" }}>
            Every event tells a story. Let us tell yours.
          </p>
          <button
            onClick={() => scrollToSection("#contact")}
            className="group inline-flex items-center gap-3 text-[11px] tracking-[0.3em] text-[#C9A84C] uppercase hover:text-[#F0D080] transition-colors duration-300"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span className="h-px w-8 bg-[#C9A84C] group-hover:w-14 transition-all duration-400" />
            Start Your Journey
            <span className="h-px w-8 bg-[#C9A84C] group-hover:w-14 transition-all duration-400" />
          </button>
        </div>
      </div>
    </section>
  );
}
