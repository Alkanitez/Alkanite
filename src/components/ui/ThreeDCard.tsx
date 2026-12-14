import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function ThreeDCard({
  children,
  className = '',
  maxTilt = 8,
}: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const specularBackground = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.11), transparent 65%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
      style={{ perspective: '1100px' }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className={`group relative h-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0E0E12] transition-colors duration-300 hover:border-white/[0.2] ${className}`}
      >
        {/* Dynamic specular highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: specularBackground }}
        />

        {/* Top hairline metallic rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Subtle bottom ambient rim on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Futuristic precision corner brackets on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-white/30 opacity-0 transition-all duration-300 group-hover:left-4 group-hover:top-4 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-white/30 opacity-0 transition-all duration-300 group-hover:right-4 group-hover:top-4 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/30 opacity-0 transition-all duration-300 group-hover:bottom-4 group-hover:left-4 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-white/30 opacity-0 transition-all duration-300 group-hover:bottom-4 group-hover:right-4 group-hover:opacity-100"
        />

        {/* Depth-separated content layer */}
        <div
          className="relative z-10 h-full"
          style={{ transform: 'translateZ(26px)' }}
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
