"use client";

import { useRef, useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2, Mail, Phone, MapPin } from "lucide-react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

// FormSubmit.co — no account needed, just verify on first email
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/hello@jeenevents.com";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  message: string;
}

const eventTypes = [
  { value: "", label: "Select event type..." },
  { value: "Award Show", label: "Award Show" },
  { value: "Corporate Event", label: "Corporate Event" },
  { value: "Gala Night", label: "Gala Night" },
  { value: "Celebrity Event", label: "Celebrity Event" },
  { value: "Stage Production", label: "Stage Production" },
  { value: "Other", label: "Other" },
];

const INPUT =
  "w-full bg-[#0A0F2C]/55 border border-[#C9A84C]/14 focus:border-[#C9A84C]/45 text-[#F5F0E8] placeholder-[#F5F0E8]/22 px-4 py-3.5 text-sm outline-none transition-colors duration-300";

export default function ContactSection() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const id = useId();

  const [form, setForm] = useState<FormData>({ fullName: "", email: "", phone: "", eventType: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg("Please fill in all required fields.");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone || "Not provided",
          event_type: form.eventType || "Not specified",
          message: form.message,
          _subject: `Event Inquiry — ${form.eventType || "General"} | J.E.A.P`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await res.json();
      if (data.success === "true" || data.success === true) {
        setStatus("success");
        setForm({ fullName: "", email: "", phone: "", eventType: "", message: "" });
      } else {
        throw new Error("FormSubmit returned failure");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or email us directly.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 lg:py-40 overflow-hidden"
      aria-label="Contact J.E.A.P"
      style={{ background: "linear-gradient(180deg,#050505 0%,#0A0F2C 55%,#050505 100%)" }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/28 to-transparent" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 55% 55% at 85% 30%, rgba(201,168,76,0.05), transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <div data-reveal className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase" style={{ fontFamily: "var(--font-inter)" }}>
              Get In Touch
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <h2 data-reveal className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-[#F5F0E8] mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Let&apos;s Create Something{" "}
            <span className="text-gradient-gold italic">Extraordinary</span>
          </h2>
          <p data-reveal className="text-[#F5F0E8]/48 max-w-xl mx-auto text-base" style={{ fontFamily: "var(--font-inter)" }}>
            Tell us about your vision. Our team will reach out within 24 hours to begin crafting your prestigious experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-9 items-start">
          {/* Contact info */}
          <div data-reveal className="lg:col-span-2 space-y-7">
            <div className="border border-[#C9A84C]/10 bg-[#0A0F2C]/30 p-7 space-y-5">
              <h3 className="text-base font-semibold text-[#F5F0E8] mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                Direct Contact
              </h3>
              {[
                { icon: Mail, label: "Email", value: "hello@jeenevents.com" },
                { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
                { icon: MapPin, label: "Location", value: "New York, NY & Lagos, NG" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.25em] text-[#C9A84C]/55 uppercase mb-0.5" style={{ fontFamily: "var(--font-inter)" }}>{label}</p>
                    <p className="text-sm text-[#F5F0E8]/65" style={{ fontFamily: "var(--font-inter)" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 px-5 py-3.5 border border-[#C9A84C]/10">
              <div className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
              <p className="text-xs text-[#F5F0E8]/45" style={{ fontFamily: "var(--font-inter)" }}>
                We respond within <span className="text-[#C9A84C]">24 hours</span>
              </p>
            </div>

            <blockquote
              className="border-l-2 border-[#C9A84C]/35 pl-4 italic text-[#F5F0E8]/38 text-sm"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              &ldquo;Every great event begins with a single conversation.&rdquo;
            </blockquote>
          </div>

          {/* Form */}
          <div data-reveal className="lg:col-span-3">
            <div className="relative border border-[#C9A84C]/10 bg-[#0A0F2C]/25 p-7 lg:p-9 overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-14 h-14 border-2 border-[#C9A84C] flex items-center justify-center mb-5">
                      <CheckCircle size={26} className="text-[#C9A84C]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#F0D080] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                      Message Received
                    </h3>
                    <p className="text-sm text-[#F5F0E8]/55 max-w-xs" style={{ fontFamily: "var(--font-inter)" }}>
                      Thank you for reaching out. Our team will be in contact within 24 hours to begin crafting your experience.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-7 text-[11px] tracking-[0.3em] text-[#C9A84C] uppercase hover:text-[#F0D080] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor={`${id}-name`} className="block text-[10px] tracking-[0.3em] text-[#C9A84C]/65 uppercase mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                          Full Name <span className="text-[#C9A84C]">*</span>
                        </label>
                        <input id={`${id}-name`} type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Your full name" required className={INPUT} style={{ fontFamily: "var(--font-inter)" }} />
                      </div>
                      <div>
                        <label htmlFor={`${id}-email`} className="block text-[10px] tracking-[0.3em] text-[#C9A84C]/65 uppercase mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                          Email Address <span className="text-[#C9A84C]">*</span>
                        </label>
                        <input id={`${id}-email`} type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required className={INPUT} style={{ fontFamily: "var(--font-inter)" }} />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor={`${id}-phone`} className="block text-[10px] tracking-[0.3em] text-[#C9A84C]/65 uppercase mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                          Phone Number
                        </label>
                        <input id={`${id}-phone`} type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={INPUT} style={{ fontFamily: "var(--font-inter)" }} />
                      </div>
                      <div>
                        <label htmlFor={`${id}-event`} className="block text-[10px] tracking-[0.3em] text-[#C9A84C]/65 uppercase mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                          Event Type
                        </label>
                        <select id={`${id}-event`} name="eventType" value={form.eventType} onChange={handleChange} className={INPUT} style={{ fontFamily: "var(--font-inter)" }}>
                          {eventTypes.map(({ value, label }) => (
                            <option key={value} value={value} className="bg-[#0A0F2C]">{label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`${id}-msg`} className="block text-[10px] tracking-[0.3em] text-[#C9A84C]/65 uppercase mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                        Message / Brief <span className="text-[#C9A84C]">*</span>
                      </label>
                      <textarea id={`${id}-msg`} name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your event vision, date, estimated guest count, and any special requirements..." required rows={5} className={`${INPUT} resize-none`} style={{ fontFamily: "var(--font-inter)" }} />
                    </div>

                    <AnimatePresence>
                      {status === "error" && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-red-400 text-xs"
                          role="alert"
                        >
                          <AlertCircle size={13} />
                          <span style={{ fontFamily: "var(--font-inter)" }}>{errorMsg}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group relative w-full py-4 overflow-hidden transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] transition-opacity duration-500" />
                      <span className="absolute inset-0 bg-gradient-to-r from-[#F0D080] to-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        {status === "loading" ? (
                          <Loader2 size={15} className="animate-spin text-[#050505]" />
                        ) : (
                          <Send size={15} className="text-[#050505]" />
                        )}
                        <span className="text-[11px] tracking-[0.3em] text-[#050505] font-bold uppercase" style={{ fontFamily: "var(--font-inter)" }}>
                          {status === "loading" ? "Sending..." : "Send Message"}
                        </span>
                      </span>
                    </button>

                    <p className="text-[10px] text-[#F5F0E8]/22 text-center tracking-wider" style={{ fontFamily: "var(--font-inter)" }}>
                      Your information is kept strictly confidential. Powered by FormSubmit.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
