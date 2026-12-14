import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface SpotlightGridProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightGrid({
  children,
  className = '',
}: SpotlightGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${pointerX}px ${pointerY}px, rgba(180, 210, 255, 0.085), transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = gridRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    pointerX.set(-999);
    pointerY.set(-999);
  }

  return (
    <div
      ref={gridRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
    >
      {/* Ambient cursor-reactive radial light across the bento */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[28px] transition-opacity duration-300"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-12">
        {children}
      </div>
    </div>
  );
}
