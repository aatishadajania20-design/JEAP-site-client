"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const EVENT_TYPES = [
  "Award Show / Gala Night",
  "Corporate Event / Conference",
  "Celebrity Management",
  "Stage Production",
  "Event Planning",
  "Luxury Décor",
  "Hosting & Coordination",
  "Lighting & Production",
  "Other / Multiple Services",
];

const BUDGETS = [
  "Under ₹5 Lakhs",
  "₹5 – 15 Lakhs",
  "₹15 – 50 Lakhs",
  "₹50 Lakhs – 1 Crore",
  "Above ₹1 Crore",
  "Let's Discuss",
];

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full bg-transparent border border-[#C9A84C]/18 focus:border-[#C9A84C]/65 text-[#F5F0E8] px-4 py-3.5 text-sm tracking-wide font-light transition-all duration-300 outline-none";

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    budget: "",
    eventDate: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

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
      gsap.from("[data-form]", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.07,
        ease: "power3.out",
        delay: 0.35,
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
  };

  return (
    <div ref={pageRef} className="min-h-screen">

      {/* ── Page Hero ───────────────────────────────────── */}
      <section className="pt-40 pb-16 lg:pt-52 lg:pb-20 px-6 lg:px-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 15% 50%, rgba(201,168,76,0.06), transparent 65%)",
          }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10" data-hero>
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span
              className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Get In Touch
            </span>
          </div>
          <h1
            className="text-[clamp(3rem,7.5vw,6.5rem)] font-black leading-[0.92] tracking-tight text-[#F5F0E8] mb-8 max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
            data-hero
          >
            Begin Your<br />
            <span className="shimmer-text italic">Journey</span>
          </h1>
          <p
            className="text-[#F5F0E8]/52 text-lg font-light leading-relaxed max-w-xl"
            style={{ fontFamily: "var(--font-inter)" }}
            data-hero
          >
            Tell us about your event and we&apos;ll craft a personalised proposal within 24 hours.
            Every extraordinary experience begins with a single conversation.
          </p>
        </div>
      </section>

      {/* ── Contact Layout ──────────────────────────────── */}
      <section className="pb-28 lg:pb-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-14 lg:gap-20">

          {/* ── Form (left 3 cols) ──────────────────────── */}
          <div className="lg:col-span-3">
            {status === "success" ? (
              <div className="border border-[#C9A84C]/25 p-14 text-center">
                <CheckCircle2 size={44} className="text-[#C9A84C] mx-auto mb-6" strokeWidth={1.5} />
                <h3
                  className="text-2xl font-bold text-[#F5F0E8] mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Message Received
                </h3>
                <p
                  className="text-[#F5F0E8]/50 leading-relaxed mb-8"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Thank you for reaching out. Our team will review your enquiry and
                  get back to you within 24 hours with a personalised response.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({
                      name: "", email: "", phone: "", eventType: "",
                      budget: "", eventDate: "", message: "",
                    });
                  }}
                  className="text-[11px] tracking-[0.25em] uppercase text-[#C9A84C] hover:text-[#F0D080] transition-colors duration-300 border-b border-[#C9A84C]/30"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="name"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-inter)" }}
                    />
                  </div>
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="email"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-inter)" }}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="phone"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-inter)" }}
                    />
                  </div>
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="eventDate"
                    >
                      Event Date
                    </label>
                    <input
                      id="eventDate"
                      name="eventDate"
                      type="text"
                      value={form.eventDate}
                      onChange={handleChange}
                      placeholder="DD / MM / YYYY"
                      className={inputClass}
                      style={{ fontFamily: "var(--font-inter)" }}
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="eventType"
                    >
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={handleChange}
                      className={cn(inputClass, "pr-10")}
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <option value="" disabled>Select a service</option>
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div data-form>
                    <label
                      className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                      style={{ fontFamily: "var(--font-inter)" }}
                      htmlFor="budget"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={cn(inputClass, "pr-10")}
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <option value="" disabled>Select a range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div data-form>
                  <label
                    className="block text-[10px] tracking-[0.35em] uppercase text-[#C9A84C]/60 mb-2"
                    style={{ fontFamily: "var(--font-inter)" }}
                    htmlFor="message"
                  >
                    Tell Us About Your Event *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your vision, goals, number of guests, venue preferences, or anything else that will help us craft the perfect proposal..."
                    className={cn(inputClass, "resize-none leading-relaxed")}
                    style={{ fontFamily: "var(--font-inter)" }}
                  />
                </div>

                {/* Submit */}
                <div data-form>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={cn(
                      "w-full sm:w-auto px-12 py-4 text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-300",
                      status === "loading"
                        ? "bg-[#C9A84C]/40 text-[#050505]/60 cursor-not-allowed"
                        : "bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505] hover:shadow-[0_0_30px_rgba(201,168,76,0.35)] hover:-translate-y-0.5"
                    )}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {status === "loading" ? "Sending…" : "Send Your Enquiry"}
                  </button>
                  <p
                    className="text-[11px] text-[#F5F0E8]/25 mt-3"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    We respond within 24 hours, Monday–Saturday.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* ── Info (right 2 cols) ─────────────────────── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Glow decoration */}
            <div
              aria-hidden="true"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[500px] pointer-events-none hidden lg:block"
              style={{
                background:
                  "radial-gradient(ellipse at 100% 50%, rgba(201,168,76,0.04), transparent 70%)",
              }}
            />

            <div data-form>
              <p
                className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-6"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Contact Details
              </p>
              <div className="space-y-6">
                <a
                  href="mailto:hello@jeenevents.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 border border-[#C9A84C]/20 flex items-center justify-center shrink-0 group-hover:border-[#C9A84C]/50 transition-colors duration-300">
                    <Mail size={14} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C]/50 mb-1"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Email
                    </div>
                    <div
                      className="text-sm text-[#F5F0E8]/65 group-hover:text-[#F5F0E8] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      hello@jeenevents.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+919829000000"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-9 h-9 border border-[#C9A84C]/20 flex items-center justify-center shrink-0 group-hover:border-[#C9A84C]/50 transition-colors duration-300">
                    <Phone size={14} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C]/50 mb-1"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Phone
                    </div>
                    <div
                      className="text-sm text-[#F5F0E8]/65 group-hover:text-[#F5F0E8] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      +91 98290-00000
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                    <MapPin size={14} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C]/50 mb-1"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Location
                    </div>
                    <div
                      className="text-sm text-[#F5F0E8]/65 leading-relaxed"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Jaipur, Rajasthan, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="section-divider" />

            {/* Promise block */}
            <div className="border border-[#C9A84C]/10 p-8" data-form>
              <p
                className="text-[9px] tracking-[0.55em] text-[#C9A84C] uppercase mb-5"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Our Promise
              </p>
              <p
                className="text-lg italic font-light text-[#F5F0E8]/70 leading-[1.65]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;Every enquiry is treated with the same respect we give to the event itself
                — with full attention, genuine care, and absolute discretion.&rdquo;
              </p>
            </div>

            {/* Instagram CTA */}
            <div data-form>
              <p
                className="text-[10px] tracking-[0.35em] uppercase text-[#F5F0E8]/30 mb-4"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Follow Our Work
              </p>
              <a
                href="https://www.instagram.com/jeeneventzandplanners"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#C9A84C] hover:text-[#F0D080] transition-colors duration-300 group"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                <span>@jeeneventzandplanners</span>
                <span className="h-px w-4 bg-current group-hover:w-8 transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
