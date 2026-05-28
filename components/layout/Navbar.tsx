"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#050505]/95 border-b border-[#C9A84C]/8"
            : "bg-transparent"
        )}
        role="banner"
        style={{ opacity: 0 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex flex-col items-start" aria-label="J.E.A.P — Home">
            <span
              className="text-[22px] font-black tracking-widest shimmer-text leading-none"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              J.E.A.P
            </span>
            <span
              className="text-[8px] tracking-[0.45em] text-[#C9A84C]/50 font-light uppercase mt-0.5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Jeen Eventz & Planners
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 group pb-0.5",
                    isActive
                      ? "text-[#F0D080]"
                      : "text-[#F5F0E8]/55 hover:text-[#F0D080]"
                  )}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-px bg-gradient-to-r from-[#C9A84C] to-[#F0D080] transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="ml-4 px-6 py-2.5 text-[10px] tracking-[0.25em] uppercase font-semibold border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#050505] hover:border-[#C9A84C] transition-all duration-300"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Book Now
            </Link>
          </nav>

          {/* Hamburger — CSS animated */}
          <button
            className="md:hidden relative z-[60] p-2 text-[#C9A84C] hover:text-[#F0D080] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <div className="flex flex-col gap-[5px] w-6">
              <span
                className={cn(
                  "block h-px bg-current origin-center transition-all duration-300",
                  menuOpen ? "w-6 rotate-45 translate-y-[6px]" : "w-6"
                )}
              />
              <span
                className={cn(
                  "block h-px bg-current transition-all duration-300",
                  menuOpen ? "w-0 opacity-0" : "w-4 opacity-100"
                )}
              />
              <span
                className={cn(
                  "block h-px bg-current origin-center transition-all duration-300",
                  menuOpen ? "w-6 -rotate-45 -translate-y-[6px]" : "w-6"
                )}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505] md:hidden transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Mobile navigation"
      >
        {/* Ambient glow center */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 55% 35% at 50% 50%, rgba(201,168,76,0.06), transparent)",
          }}
        />

        {/* Top gold line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

        <nav className="relative flex flex-col items-center gap-8">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={cn(
              "text-2xl tracking-[0.15em] uppercase transition-colors duration-200",
              pathname === "/" ? "text-[#F0D080]" : "text-[#F5F0E8]/65 hover:text-[#F0D080]"
            )}
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "text-2xl tracking-[0.15em] uppercase transition-colors duration-200",
                pathname === link.href
                  ? "text-[#F0D080]"
                  : "text-[#F5F0E8]/65 hover:text-[#F0D080]"
              )}
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 px-10 py-3.5 text-[11px] tracking-[0.3em] uppercase font-bold bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#050505]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Book a Consultation
          </Link>
        </nav>
      </div>
    </>
  );
}
