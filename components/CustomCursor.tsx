"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onEnterLink = (e: Event) => {
      if ((e.target as Element).closest("a, button, [role='button']")) {
        setHovering(true);
      }
    };
    const onLeaveLink = () => setHovering(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onEnterLink);
    document.addEventListener("mouseout", onLeaveLink);

    // Smooth trailing dot
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    let trailX = -100;
    let trailY = -100;

    const tick = () => {
      trailX = lerp(trailX, targetRef.current.x, 0.12);
      trailY = lerp(trailY, targetRef.current.y, 0.12);
      setTrailPos({ x: trailX, y: trailY });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onEnterLink);
      document.removeEventListener("mouseout", onLeaveLink);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Outer ring - trails slowly */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full border border-[#C9A84C]/40 transition-[width,height] duration-200"
        style={{
          left: trailPos.x,
          top: trailPos.y,
          width: hovering ? 56 : clicking ? 24 : 40,
          height: hovering ? 56 : clicking ? 24 : 40,
          transform: "translate(-50%, -50%)",
          boxShadow: hovering
            ? "0 0 20px rgba(201,168,76,0.3), inset 0 0 20px rgba(201,168,76,0.05)"
            : "none",
          background: hovering ? "rgba(201,168,76,0.05)" : "transparent",
          transition: "width 0.2s, height 0.2s, box-shadow 0.2s, background 0.2s",
        }}
        aria-hidden="true"
      />
      {/* Inner dot - follows exactly */}
      <div
        className="pointer-events-none fixed z-[9999] rounded-full bg-[#C9A84C]"
        style={{
          left: pos.x,
          top: pos.y,
          width: clicking ? 6 : 5,
          height: clicking ? 6 : 5,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 8px rgba(201,168,76,0.8)",
          transition: "width 0.1s, height 0.1s",
        }}
        aria-hidden="true"
      />
      {/* Gold glow halo on hover */}
      {hovering && (
        <div
          className="pointer-events-none fixed z-[9998] rounded-full"
          style={{
            left: pos.x,
            top: pos.y,
            width: 80,
            height: 80,
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
