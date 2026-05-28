"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Star, Users, Globe } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const stats = [
  { value: 200, suffix: "+", label: "Events Produced", icon: Star },
  { value: 50, suffix: "+", label: "Awards Delivered", icon: Award },
  { value: 10, suffix: "+", label: "Years of Excellence", icon: Globe },
  { value: 500, suffix: "+", label: "Happy Clients", icon: Users },
];

function AnimatedCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    if (!active || done.current || !ref.current) return;
    done.current = true;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(obj.v) + suffix;
      },
    });
  }, [active, target, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function AboutSection() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const statsRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  // Left image slide-in
  useEffect(() => {
    if (!imgRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(imgRef.current, { x: -40, opacity: 0 });
    const t = ScrollTrigger.create({
      trigger: imgRef.current,
      start: "top 82%",
      once: true,
      onEnter: () =>
        gsap.to(imgRef.current!, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }),
    });
    return () => t.kill();
  }, []);

  // Stats entrance
  useEffect(() => {
    if (!statsRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = statsRef.current.querySelectorAll<HTMLElement>(".stat-card");
    gsap.set(cards, { opacity: 0, y: 28 });
    const t = ScrollTrigger.create({
      trigger: statsRef.current,
      start: "top 86%",
      once: true,
      onEnter: () => {
        setStatsActive(true);
        gsap.to(cards, { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" });
      },
    });
    return () => t.kill();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-gradient-to-b from-[#050505] to-[#0A0F2C] overflow-hidden"
      aria-label="About J.E.A.P"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(201,168,76,0.04), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <div ref={imgRef} className="relative" style={{ opacity: 0 }}>
            <div className="relative overflow-hidden aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/jeap-about-main/800/600"
                alt="Award ceremony event"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C]/75 via-transparent to-transparent" />
              <div className="absolute inset-0 border border-[#C9A84C]/15 pointer-events-none" />
            </div>

            {/* Floating accent card */}
            <div
              className="absolute -bottom-6 -right-6 w-36 h-36 overflow-hidden border border-[#C9A84C]/20"
              style={{ animation: "floatY 4s ease-in-out infinite" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/jeap-about-accent/200/200"
                alt=""
                className="w-full h-full object-cover opacity-50"
                loading="lazy"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-[#0A0F2C]/55 flex items-end p-3">
                <p className="text-[8px] tracking-[0.3em] text-[#C9A84C] uppercase w-full text-center" style={{ fontFamily: "var(--font-inter)" }}>
                  Since 2014
                </p>
              </div>
            </div>

            <div className="absolute -top-3 -left-3 w-7 h-7 border-l-2 border-t-2 border-[#C9A84C]/40" />
            <div className="absolute -bottom-3 -right-3 w-7 h-7 border-r-2 border-b-2 border-[#C9A84C]/40 translate-x-6 translate-y-6" />
          </div>

          {/* Text column */}
          <div className="space-y-5">
            <div data-reveal className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#C9A84C]" />
              <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
                Our Story
              </span>
            </div>

            <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              <span className="text-[#F5F0E8]">Elevating Events</span>
              <br />
              <span className="text-gradient-gold italic">Into Legacies</span>
            </h2>

            <p data-reveal className="text-[#F5F0E8]/58 text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              Founded on a passion for perfection,{" "}
              <strong className="text-[#C9A84C] font-medium">Jeen Eventz and Planners</strong> has
              spent over a decade transforming visions into unforgettable realities. From intimate
              corporate ceremonies to grand award galas attended by thousands, we orchestrate every
              detail with surgical precision and artistic flair.
            </p>
            <p data-reveal className="text-[#F5F0E8]/58 text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              Our expertise spans{" "}
              <span className="text-[#F0D080]">Award Shows</span>,{" "}
              <span className="text-[#F0D080]">Corporate Events</span>,{" "}
              <span className="text-[#F0D080]">Luxury Gala Nights</span>,{" "}
              <span className="text-[#F0D080]">Celebrity Management</span>, and full-scale{" "}
              <span className="text-[#F0D080]">Entertainment Production</span>.
            </p>

            <div data-reveal className="section-divider" />

            <div data-reveal className="flex flex-wrap gap-2">
              {["Award Shows","Corporate Galas","Stage Management","Celebrity Management","Luxury Decor","Entertainment"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-[10px] tracking-[0.2em] border border-[#C9A84C]/20 text-[#C9A84C]/65 uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-24">
          {stats.map(({ value, suffix, label, icon: Icon }) => (
            <div
              key={label}
              className="stat-card border border-[#C9A84C]/10 hover:border-[#C9A84C]/25 bg-[#0A0F2C]/35 p-6 text-center transition-colors duration-300 group"
            >
              <div className="flex justify-center mb-3">
                <div className="w-10 h-10 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/45 flex items-center justify-center transition-colors duration-300">
                  <Icon size={17} className="text-[#C9A84C]" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gradient-gold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                <AnimatedCounter target={value} suffix={suffix} active={statsActive} />
              </div>
              <div className="text-[10px] tracking-[0.25em] text-[#F5F0E8]/45 uppercase" style={{ fontFamily: "var(--font-inter)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/18 to-transparent" />
      <style>{`@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>
    </section>
  );
}
