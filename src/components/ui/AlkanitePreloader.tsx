import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface AlkanitePreloaderProps {
  isReady: boolean;
  onComplete: () => void;
}

export function AlkanitePreloader({
  isReady,
  onComplete,
}: AlkanitePreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Smoothly advance toward 88% while waiting, then race to 100% once ready (with 4.5s safety cap)
  useEffect(() => {
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const forceReady = elapsed > 4500;
      const ready = isReady || forceReady;

      setProgress((prev) => {
        if (ready) {
          const next = prev + Math.max(2.4, (100 - prev) * 0.16);
          return next >= 99.6 ? 100 : next;
        }
        // Asymptotic fill up to 88% while Spline & assets load
        const target = 88;
        const step = (target - prev) * 0.035;
        return Math.min(target, prev + Math.max(0.25, step));
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isReady]);

  // Once 100% filled, pause briefly at full brightness, then fade out
  useEffect(() => {
    if (progress < 100) return;

    const t1 = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, 280);

    const t2 = window.setTimeout(() => {
      onComplete();
    }, 820);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [progress, onComplete]);

  // Convert 0..100 progress to SVG Y coordinate (104 bottom -> -8 top for complete coverage)
  const waterY = 104 - (progress / 100) * 112;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="alkanite-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060608]"
        >
          {/* Subtle ambient radial glow behind logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-white/[0.035] blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Static ALKANITE logo with liquid water-fill clipPath */}
            <svg
              viewBox="0 0 100 100"
              className="h-24 w-24 sm:h-28 sm:w-28"
              aria-label="Cargando ALKANITE"
            >
              <defs>
                {/* Exact ALKANITE isotipo shape used as clip mask */}
                <clipPath id="alkanite-liquid-clip">
                  <path d="M59 5L40 94L6 75L59 5Z" />
                  <path d="M58 21L94 71L71 80L58 21Z" />
                  <path d="M61 51L65 64L45 81L52 62L61 51Z" />
                </clipPath>

                {/* Bright glow filter for filled liquid */}
                <filter id="alkanite-bright-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base dim silhouette */}
              <g fill="rgba(255, 255, 255, 0.12)">
                <path d="M59 5L40 94L6 75L59 5Z" />
                <path d="M58 21L94 71L71 80L58 21Z" />
                <path d="M61 51L65 64L45 81L52 62L61 51Z" />
              </g>

              {/* Rising liquid wave clipped strictly inside the ALKANITE logo */}
              <g clipPath="url(#alkanite-liquid-clip)" filter="url(#alkanite-bright-glow)">
                <motion.g
                  animate={{ x: [0, -100] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                >
                  <path
                    d={`M 0 ${waterY} Q 25 ${waterY - 5} 50 ${waterY} T 100 ${waterY} T 150 ${waterY} T 200 ${waterY} L 200 120 L 0 120 Z`}
                    fill="#FFFFFF"
                  />
                </motion.g>
              </g>
            </svg>

            {/* Minimalist numeric telemetry */}
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-[#9496A1]">
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
