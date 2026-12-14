import React, { Component, Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * URL de la escena 3D de Spline (soporta tanto enlaces `.splinecode` como URLs públicas `my.spline.design`).
 */
export const SPLINE_SCENE_URL =
  'https://my.spline.design/nexbotrobotcharacterconcept-33nJJdNzFQi8Y2ToA27GjJy4/?v=202612140757';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SpatialFallback({ isConfigured }: { isConfigured: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#060608]">
      {/* Atmospheric depth lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 62% 45%, rgba(165, 195, 255, 0.12), transparent 70%), radial-gradient(circle at 30% 60%, rgba(255, 255, 255, 0.04), transparent 55%)',
        }}
      />

      {/* Spatial ALKANITE backdrop typography */}
      <div className="pointer-events-none select-none text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[15vw] font-bold leading-none tracking-[-0.04em] text-white/[0.045] md:text-[13vw]"
        >
          ALKANITE
        </motion.div>
      </div>

      {/* Metallic orbital core */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-white/[0.07] md:h-[460px] md:w-[460px]"
      >
        <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white/40 shadow-[0_0_16px_rgba(255,255,255,0.6)]" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-dashed border-white/[0.09] md:h-[320px] md:w-[320px]"
      />

      {/* Subtle status pill when SPLINE_SCENE_URL is not yet pasted */}
      {!isConfigured && (
        <div className="pointer-events-none absolute bottom-28 right-6 z-20 hidden rounded-full border border-white/[0.08] bg-[#0E0E12]/80 px-3.5 py-1.5 font-mono text-[11px] text-[#9496A1] backdrop-blur-md md:block">
          SCENE_SLOT :: SPLINE_SCENE_URL
        </div>
      )}
    </div>
  );
}

function SplineLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#060608]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border border-white/15 border-t-white/80" />
        <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
          Cargando escena 3D
        </span>
      </div>
    </div>
  );
}

export function HeroSplineScene({ onReady }: { onReady?: () => void }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const trimmedUrl = SPLINE_SCENE_URL.trim();
  const hasUrl = trimmedUrl.length > 0;
  const isSplineCode = trimmedUrl.endsWith('.splinecode');

  function handleSceneReady() {
    setIsLoaded(true);
    // Give Spline WebGL a short settle window to paint its first frame behind the preloader
    window.setTimeout(() => {
      onReady?.();
    }, 650);
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#000000]">
      {hasUrl ? (
        isSplineCode ? (
          <SplineErrorBoundary fallback={<SpatialFallback isConfigured />}>
            <Suspense fallback={<SplineLoader />}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0.3 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                <Spline
                  scene={trimmedUrl}
                  onLoad={handleSceneReady}
                  className="h-full w-full"
                />
              </motion.div>
            </Suspense>
          </SplineErrorBoundary>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#000000]">
            <div className="relative h-[62dvh] w-full md:h-[calc(100%+68px)]">
              <iframe
                src={trimmedUrl}
                title="ALKANITE 3D Robot Scene"
                width="100%"
                height="100%"
                loading="eager"
                onLoad={handleSceneReady}
                allow="autoplay; fullscreen; xr-spatial-tracking"
                className="pointer-events-none block h-full w-full border-0 md:pointer-events-auto"
              />
              {/* Mask Spline watermark badge in bottom-right corner on mobile & desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-20 h-16 w-52 bg-gradient-to-t from-[#060608] via-[#000000] to-transparent"
              />
            </div>
          </div>
        )
      ) : (
        <SpatialFallback isConfigured={false} />
      )}

      {/* Top subtle vignette for navbar contrast */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060608]/80 via-[#060608]/25 to-transparent md:h-32" />

      {/* Bottom seamless blend into page body */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060608] via-[#060608]/75 to-transparent md:h-44" />
    </div>
  );
}
