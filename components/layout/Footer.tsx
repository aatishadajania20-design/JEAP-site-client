import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/jeeneventzandplanners",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-[#C9A84C]/8 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.04), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3
                className="text-3xl font-black tracking-widest shimmer-text mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                J.E.A.P
              </h3>
              <p
                className="text-[9px] tracking-[0.45em] text-[#C9A84C]/50 uppercase"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Jeen Eventz and Planners
              </p>
            </div>
            <p
              className="text-[#F5F0E8]/45 text-sm leading-[1.85] max-w-xs mb-8"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Crafting prestigious experiences across award shows, corporate galas,
              luxury ceremonies, and world-class entertainment events.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ svg, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-9 h-9 border border-[#C9A84C]/18 flex items-center justify-center text-[#C9A84C]/55 hover:text-[#F0D080] hover:border-[#C9A84C]/50 transition-all duration-300"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase font-semibold mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[#F5F0E8]/45 hover:text-[#C9A84C] transition-colors duration-200 flex items-center gap-2 group"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    <span className="w-0 h-px bg-[#C9A84C] group-hover:w-4 transition-all duration-300" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-[10px] tracking-[0.35em] text-[#C9A84C] uppercase font-semibold mb-6"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={13} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-sm text-[#F5F0E8]/45" style={{ fontFamily: "var(--font-inter)" }}>
                  hello@jeenevents.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={13} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-sm text-[#F5F0E8]/45" style={{ fontFamily: "var(--font-inter)" }}>
                  +91 98290-00000
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={13} className="text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-sm text-[#F5F0E8]/45" style={{ fontFamily: "var(--font-inter)" }}>
                  Jaipur, Rajasthan, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-[#F5F0E8]/25 tracking-wider"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            &copy; {new Date().getFullYear()} J.E.A.P — Jeen Eventz and Planners. All rights reserved.
          </p>
          <p
            className="text-xs text-[#C9A84C]/35 tracking-widest italic"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            &ldquo;Crafting Prestigious Experiences&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
