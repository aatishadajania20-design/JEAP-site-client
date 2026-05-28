"use client";

import { ShieldCheck, Crown, Eye, Palette, Medal, Clock } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const features = [
  { icon: ShieldCheck, title: "Professional Execution", description: "Every element is coordinated with military precision. Our experienced team ensures zero surprises on the day — only flawless delivery." },
  { icon: Crown, title: "Luxury Experience", description: "We engineer an atmosphere of prestige and grandeur, crafting an environment that makes every attendee feel like royalty." },
  { icon: Eye, title: "Attention to Detail", description: "From the placement of a centerpiece to the timing of a spotlight — every micro-detail is curated, tested, and perfected." },
  { icon: Palette, title: "Creative Direction", description: "Our in-house creative team transforms your brief into an aesthetic vision, producing original concepts that captivate and inspire." },
  { icon: Medal, title: "Elite Track Record", description: "With over 200 successful events and 50+ prestigious award ceremonies, our portfolio speaks before we even enter a room." },
  { icon: Clock, title: "End-to-End Management", description: "You focus on your guests — we handle everything else. From vendor coordination to post-event wrap-up, we own the process." },
];

export default function WhyChooseUsSection() {
  const sectionRef = useGsapReveal<HTMLElement>({ stagger: 0.09 });

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-28 lg:py-40 overflow-hidden"
      aria-label="Why Choose J.E.A.P"
      style={{ background: "linear-gradient(180deg,#050505 0%,#0A0F2C 50%,#050505 100%)" }}
    >
      {/* Grid pattern — CSS background, zero JS */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(201,168,76,1) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,1) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 55% 55% at 85% 30%, rgba(201,168,76,0.05), transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-14 items-end mb-16">
          <div>
            <div data-reveal className="flex items-center gap-4 mb-5">
              <div className="h-px w-10 bg-[#C9A84C]" />
              <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
                Our Distinction
              </span>
            </div>
            <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              <span className="text-[#F5F0E8]">Why the World&apos;s</span>
              <br />
              <span className="text-gradient-gold italic">Best Choose Us</span>
            </h2>
          </div>
          <p data-reveal className="text-[#F5F0E8]/52 text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            In a market saturated with event planners, J.E.A.P stands alone. We combine the
            precision of a production house with the elegance of a luxury brand — delivering
            experiences that exceed expectation at every touchpoint.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              data-reveal
              className="group relative p-7 border border-[#C9A84C]/8 bg-[#0A0F2C]/35 hover:border-[#C9A84C]/28 transition-[border-color,transform] duration-300 hover:-translate-y-1"
              style={{ willChange: "transform" }}
            >
              {/* Top inset glow on hover — box-shadow (GPU composite) */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "inset 0 1px 0 rgba(201,168,76,0.25)" }}
              />

              {/* Decorative number */}
              <div
                className="absolute top-4 right-4 text-5xl font-black text-[#C9A84C]/4 group-hover:text-[#C9A84C]/8 transition-colors duration-300 select-none"
                style={{ fontFamily: "var(--font-playfair)" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="w-11 h-11 mb-5 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/50 flex items-center justify-center transition-colors duration-300">
                <f.icon size={19} className="text-[#C9A84C]" />
              </div>

              <h3 className="text-[0.95rem] font-semibold text-[#F5F0E8] mb-3 group-hover:text-[#F0D080] transition-colors duration-300" style={{ fontFamily: "var(--font-playfair)" }}>
                {f.title}
              </h3>
              <p className="text-sm text-[#F5F0E8]/48 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                {f.description}
              </p>

              <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/0 group-hover:via-[#C9A84C]/28 to-transparent transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
