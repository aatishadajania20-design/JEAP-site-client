"use client";

import { useRef } from "react";
import { Trophy, Building2, Mic2, Star, CalendarDays, Gem, Lightbulb, Users2 } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { scrollToSection } from "@/lib/scroll";

const services = [
  { icon: Trophy, title: "Award Shows", description: "Spectacular award ceremonies produced with cinematic precision — from intimate industry honors to televised grand galas." },
  { icon: Building2, title: "Corporate Events", description: "High-impact corporate experiences — product launches, annual conferences, brand activations, and executive retreats." },
  { icon: Mic2, title: "Stage Management", description: "Flawless live event execution with professional stage direction, cue-to-cue coordination, and technical oversight." },
  { icon: Star, title: "Celebrity Management", description: "Seamless talent coordination, VIP logistics, and celebrity liaison services for high-profile appearances." },
  { icon: CalendarDays, title: "Event Planning", description: "End-to-end event architecture from concept through execution, with meticulous timeline and vendor management." },
  { icon: Gem, title: "Luxury Decor", description: "Breathtaking bespoke set design, floral art, and atmospheric styling that transforms spaces into extraordinary environments." },
  { icon: Lightbulb, title: "Production & Lighting", description: "State-of-the-art AV production, dramatic lighting design, and immersive sound engineering for unforgettable atmosphere." },
  { icon: Users2, title: "Hosting & Coordination", description: "Professional MC services and on-the-ground coordination ensuring every element runs with impeccable timing." },
];

export default function ServicesSection() {
  const sectionRef = useGsapReveal<HTMLElement>({ stagger: 0.07 });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-[#050505] overflow-hidden"
      aria-label="Our Services"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.03), transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-18">
          <div data-reveal className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
              What We Offer
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F5F0E8] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Our Premium{" "}
            <span className="text-gradient-gold italic">Services</span>
          </h2>
          <p data-reveal className="text-[#F5F0E8]/48 max-w-xl mx-auto text-base" style={{ fontFamily: "var(--font-inter)" }}>
            From conception to curtain call, we deliver every service with the highest standard of luxury and professional execution.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              data-reveal
              className="group relative p-6 border border-[#C9A84C]/10 bg-[#0A0F2C]/20 hover:border-[#C9A84C]/35 transition-[border-color,transform] duration-300 hover:-translate-y-1.5"
              style={{ willChange: "transform" }}
            >
              {/* Top reveal line */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/0 group-hover:via-[#C9A84C]/50 to-transparent transition-all duration-500" />

              {/* Icon */}
              <div className="w-11 h-11 mb-5 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/55 flex items-center justify-center transition-colors duration-300">
                <service.icon size={19} className="text-[#C9A84C] group-hover:text-[#F0D080] transition-colors duration-300" />
              </div>

              <h3 className="text-[0.95rem] font-semibold text-[#F5F0E8] mb-2.5 group-hover:text-[#F0D080] transition-colors duration-300" style={{ fontFamily: "var(--font-playfair)" }}>
                {service.title}
              </h3>
              <p className="text-sm text-[#F5F0E8]/48 leading-relaxed group-hover:text-[#F5F0E8]/65 transition-colors duration-300" style={{ fontFamily: "var(--font-inter)" }}>
                {service.description}
              </p>

              {/* Bottom-right corner accent */}
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#C9A84C]/0 group-hover:border-[#C9A84C]/40 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-reveal className="text-center mt-14">
          <button
            onClick={() => scrollToSection("#contact")}
            className="group px-10 py-4 border border-[#C9A84C]/30 hover:border-[#C9A84C] text-[#C9A84C] hover:text-[#F0D080] text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-300"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Discuss Your Event
            <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
          </button>
        </div>
      </div>

      {/* SVG diagonal divider */}
      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" aria-hidden="true">
          <path d="M0 50L720 0L1440 50H0Z" fill="#0A0F2C" fillOpacity="0.4" />
        </svg>
      </div>
    </section>
  );
}
