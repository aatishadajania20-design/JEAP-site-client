"use client";

// Module-level Lenis reference so any component can trigger smooth scrolls
let _lenis: import("lenis").default | null = null;

export function registerLenis(instance: import("lenis").default | null) {
  _lenis = instance;
}

export function scrollToSection(selector: string, offset = -80) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (_lenis) {
    _lenis.scrollTo(el as HTMLElement, { offset });
  } else {
    (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  }
}
