"use client";

import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Quote } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const slideVariants: Variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.55, ease: EASE } },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.35 } }),
};

const testimonials = [
  {
    quote: "J.E.A.P produced our annual corporate awards night with an elegance I've never seen before. Every detail was immaculate — from the stage design to the timing of every announcement. Our guests were absolutely blown away.",
    name: "Victoria Osei",
    role: "CEO, Prestige Holdings Ltd.",
    avatar: "jeap-avatar-1",
  },
  {
    quote: "Working with Jeen Eventz for our celebrity charity gala was a seamless, world-class experience. They managed talent, logistics, production, and decor all at once — and delivered perfection. We'll be using them for every major event going forward.",
    name: "James Adekunle",
    role: "Director, The Adekunle Foundation",
    avatar: "jeap-avatar-2",
  },
  {
    quote: "The team at J.E.A.P elevated our product launch into a cinematic event. The production quality, the lighting, the guest experience — all of it screamed luxury. Our brand has never looked better in the eyes of our industry.",
    name: "Sophia Chen",
    role: "VP Marketing, Luxe Brands International",
    avatar: "jeap-avatar-3",
  },
  {
    quote: "I've attended hundreds of award ceremonies in my career. The ones produced by Jeen Eventz are in a class of their own. The attention to detail is extraordinary — you can feel the passion in every element of the show.",
    name: "Marcus Wellington",
    role: "Entertainment Executive & Producer",
    avatar: "jeap-avatar-4",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setActive((p) => (p + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const go = (idx: number) => {
    setDirection(idx > active ? 1 : -1);
    setActive(idx);
  };

  const cur = testimonials[active];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-[#050505] overflow-hidden"
      aria-label="Client Testimonials"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/22 to-transparent" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(201,168,76,0.04), transparent)" }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <div data-reveal className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
              Client Voices
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F5F0E8]" style={{ fontFamily: "var(--font-playfair)" }}>
            Words From Our{" "}
            <span className="text-gradient-gold italic">Distinguished Clients</span>
          </h2>
        </div>

        {/* Card */}
        <div data-reveal className="relative">
          <div className="relative border border-[#C9A84C]/10 bg-[#0A0F2C]/30 p-9 lg:p-12 overflow-hidden min-h-[280px] flex flex-col justify-center">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />
            <div className="absolute top-6 right-7 opacity-8 pointer-events-none" aria-hidden="true">
              <Quote size={72} className="text-[#C9A84C]" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-[#C9A84C] text-sm">★</span>)}
                </div>
                <blockquote
                  className="text-[clamp(0.95rem,2.2vw,1.2rem)] text-[#F5F0E8]/78 leading-relaxed italic mb-7 font-light"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  &ldquo;{cur.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-full overflow-hidden border-2 border-[#C9A84C]/28 shrink-0 w-12 h-12">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://picsum.photos/seed/${cur.avatar}/100/100`}
                      alt={cur.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#F0D080] text-sm" style={{ fontFamily: "var(--font-playfair)" }}>{cur.name}</p>
                    <p className="text-[#F5F0E8]/38 text-xs tracking-wider mt-0.5" style={{ fontFamily: "var(--font-inter)" }}>{cur.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot navigation */}
          <div className="flex items-center justify-center gap-3 mt-7" role="tablist">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => go(i)}
                className={`rounded-full transition-all duration-400 ${
                  i === active ? "w-8 h-2 bg-gradient-to-r from-[#C9A84C] to-[#F0D080]" : "w-2 h-2 bg-[#C9A84C]/28 hover:bg-[#C9A84C]/55"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              onClick={() => go((active - 1 + testimonials.length) % testimonials.length)}
              className="w-9 h-9 border border-[#C9A84C]/18 hover:border-[#C9A84C]/55 flex items-center justify-center text-[#C9A84C]/55 hover:text-[#C9A84C] transition-all duration-300 text-lg leading-none"
              aria-label="Previous testimonial"
            >
              ‹
            </button>
            <button
              onClick={() => go((active + 1) % testimonials.length)}
              className="w-9 h-9 border border-[#C9A84C]/18 hover:border-[#C9A84C]/55 flex items-center justify-center text-[#C9A84C]/55 hover:text-[#C9A84C] transition-all duration-300 text-lg leading-none"
              aria-label="Next testimonial"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
