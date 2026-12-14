import React, { Suspense, lazy, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Cpu,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { HeroSplineScene } from './components/3d/HeroSplineScene';
import { ThreeDCard } from './components/ui/ThreeDCard';
import { SpotlightGrid } from './components/ui/SpotlightGrid';
import { AlkaniteLogoMark, AlkaniteWordmark } from './components/ui/AlkaniteWordmark';
import { AlkanitePreloader } from './components/ui/AlkanitePreloader';
import { AmbientCursor } from './components/ui/AmbientCursor';

const SectorPreviewSection = lazy(() =>
  import('./components/sections/SectorPreviewSection').then((m) => ({
    default: m.SectorPreviewSection,
  }))
);
const PricingSection = lazy(() =>
  import('./components/sections/PricingSection').then((m) => ({
    default: m.PricingSection,
  }))
);
const FaqAndContactSection = lazy(() =>
  import('./components/sections/FaqAndContactSection').then((m) => ({
    default: m.FaqAndContactSection,
  }))
);

function MagneticButton({
  children,
  href = '#contacto',
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 20 });
  const springY = useSpring(y, { stiffness: 320, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.22);
    y.set(offsetY * 0.22);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#F4F4F6] text-[#060608] hover:bg-white shadow-[0_0_30px_rgba(255,255,255,0.14)]'
      : 'bg-[#0E0E12]/80 text-[#F4F4F6] border border-white/[0.1] hover:border-white/[0.24] hover:bg-[#15151B]';

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold tracking-tight transition-colors duration-200 ${baseStyles} ${className}`}
    >
      {children}
    </motion.a>
  );
}

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Entendemos tu negocio',
    tag: 'DIAGNÓSTICO_GRATIS',
    description:
      'Analizamos tu rubro, tus clientes y lo que necesitas lograr: más reservas, pedidos por WhatsApp o ventas directas.',
  },
  {
    index: '02',
    title: 'Diseño a medida que destaca',
    tag: 'CERO_PLANTILLAS',
    description:
      'Creamos una interfaz moderna y atractiva pensada para que tu marca se vea profesional desde el primer vistazo.',
  },
  {
    index: '03',
    title: 'Funcionalidad pensada para vender',
    tag: 'CONVERSIÓN_REAL',
    description:
      'Integramos catálogos de productos, menús digitales, agenda de citas, mapa y contacto directo a WhatsApp en un clic.',
  },
  {
    index: '04',
    title: 'Publicación rápida y escalable',
    tag: 'LISTA_PARA_CRECER',
    description:
      'Tu web queda online, optimizada para celulares y buscadores, preparada para sumar nuevas funciones cuando tu negocio crezca.',
  },
];

export function App() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const pageProgressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
  });
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const threshold = typeof window !== 'undefined' ? window.innerHeight * 0.6 : 480;
    const next = latest > threshold;
    if (next !== isPastHero) {
      setIsPastHero(next);
    }
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollCueOpacity = useTransform(heroScroll, [0, 0.25], [1, 0]);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(timelineProgress, {
    stiffness: 180,
    damping: 26,
  });

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen bg-[#060608] text-[#F4F4F6] spatial-noise">
      {showPreloader && (
        <AlkanitePreloader
          isReady={isSceneReady}
          onComplete={() => setShowPreloader(false)}
        />
      )}

      <AmbientCursor />

      {/* Floating Glassmorphic Navbar */}
      <header className="fixed inset-x-0 top-4 z-50 mx-auto max-w-6xl px-3 sm:top-5 sm:px-4">
        <nav className="glass-panel relative grid grid-cols-[1fr_auto] items-center overflow-hidden rounded-2xl px-4 py-3 md:grid-cols-[1fr_auto_1fr] md:px-7 md:py-4">
          {/* Subtle scroll progress telemetry hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: pageProgressScale, transformOrigin: 'left' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-white/20 via-white/75 to-white/20"
          />
          <a
            href="#hero"
            aria-label="ALKANITE Inicio"
            className="flex items-center gap-3 justify-self-start text-white"
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="flex items-center justify-center"
            >
              <AlkaniteLogoMark
                className={`text-white transition-all duration-300 ${
                  isPastHero ? 'h-6 w-6 sm:h-7 sm:w-7' : 'h-8 w-8 sm:h-10 sm:w-10'
                }`}
              />
            </motion.div>

            <AnimatePresence initial={false}>
              {isPastHero && (
                <motion.span
                  key="brand-wordmark"
                  initial={{ opacity: 0, x: -8, width: 0 }}
                  animate={{ opacity: 1, x: 0, width: 'auto' }}
                  exit={{ opacity: 0, x: -8, width: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center overflow-hidden text-white"
                >
                  <AlkaniteWordmark className="h-3 w-auto sm:h-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </a>

          <div className="hidden items-center gap-8 justify-self-center text-sm font-medium text-[#9496A1] md:flex md:text-[15px]">
            <a href="#soluciones" className="transition-colors hover:text-white">
              Soluciones
            </a>
            <a href="#rubros" className="transition-colors hover:text-white">
              Rubros
            </a>
            <a href="#planes" className="transition-colors hover:text-white">
              Planes
            </a>
            <a href="#contacto" className="transition-colors hover:text-white">
              Contacto
            </a>
          </div>

          <div className="flex items-center gap-2 justify-self-end">
            <MagneticButton
              href="#contacto"
              className="px-3.5 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Cotizar
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Abrir menú"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Glass Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {[
                { label: 'Soluciones', href: '#soluciones' },
                { label: 'Ejemplos por Rubro', href: '#rubros' },
                { label: 'Planes', href: '#planes' },
                { label: 'Proceso', href: '#proceso' },
                { label: 'Preguntas Frecuentes', href: '#faq' },
                { label: 'Contacto', href: '#contacto' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#D1D3DC] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen 3D Hero Stage (Pure Robot + ALKANITE Backdrop) */}
      <section
        id="hero"
        ref={heroRef}
        className="relative h-[100dvh] min-h-[580px] w-full overflow-hidden bg-[#000000]"
      >
        <div className="absolute inset-0 z-0">
          <HeroSplineScene onReady={() => setIsSceneReady(true)} />
        </div>

        {/* Minimalist Scroll Cue */}
        <motion.a
          href="#intro"
          style={{ opacity: scrollCueOpacity }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5 text-[#9496A1] transition-colors hover:text-white"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-6 w-px bg-gradient-to-b from-white/70 to-transparent"
          />
        </motion.a>
      </section>

      {/* Scroll-Reveal Centered Editorial Presentation */}
      <section id="intro" className="relative z-10 mx-auto max-w-4xl scroll-mt-24 px-4 pb-12 pt-24 text-center sm:px-6 md:scroll-mt-28 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
            Tu negocio merece una web
            <br className="hidden sm:block" /> que venda{' '}
            <span className="text-white/55">por ti 24/7.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl"
        >
          <p className="text-base leading-relaxed text-[#9496A1] md:text-lg">
            En <strong className="font-semibold text-white">ALKANITE</strong>{' '}
            desarrollamos páginas web a medida para tiendas, restaurantes,
            peluquerías, clínicas, veterinarias, galerías de ropa y
            emprendimientos: diseño atractivo, funcional, escalable y a un
            precio económico.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#contacto" variant="primary">
              Cotizar mi web
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#rubros" variant="secondary">
              Ver ejemplos
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* Capabilities / Interactive 3D Bento Grid */}
      <section id="soluciones" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 py-28 md:scroll-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
              01 // Soluciones a Medida
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              Presencia web real
              <br />
              para cada tipo de negocio.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9496A1]">
            Sin plantillas genéricas ni costos inflados de agencia. Trato directo
            con desarrollador para impulsar tus ventas desde el día uno.
          </p>
        </motion.div>

        <SpotlightGrid>
          {/* Card 1: 7 columns */}
          <div className="md:col-span-7">
            <ThreeDCard className="p-8 md:p-10">
              <div className="flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between">
                  <motion.div
                    whileHover={{ rotate: 90, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04]"
                  >
                    <Layers className="h-5 w-5 text-white" />
                  </motion.div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#9496A1]">
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="h-1.5 w-1.5 rounded-full bg-white/70"
                    />
                    SYS // 01
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                    Webs a Medida por Rubro
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9496A1] md:text-base">
                    Diseñamos exactamente lo que tu negocio necesita: cartas y
                    reservas para restaurantes, catálogos para tiendas y galerías
                    de ropa, o agenda de citas para clínicas, veterinarias y
                    peluquerías.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      'Tiendas & Ropa',
                      'Restaurantes',
                      'Clínicas & Veterinarias',
                      'Peluquerías',
                      'Emprendimientos',
                    ].map(
                      (tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ y: -2, borderColor: 'rgba(255,255,255,0.24)' }}
                          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#9496A1] transition-colors hover:text-white"
                        >
                          {tag}
                        </motion.span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </ThreeDCard>
          </div>

          {/* Card 2: 5 columns */}
          <div className="md:col-span-5">
            <ThreeDCard className="p-8 md:p-10">
              <div className="flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between">
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04]"
                  >
                    <Bot className="h-5 w-5 text-white" />
                  </motion.div>
                  <span className="font-mono text-xs text-[#9496A1]">
                    AI // 02
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Más Clientes por WhatsApp &amp; Reservas
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9496A1]">
                    Cada botón y sección está pensada para convertir visitas en
                    mensajes directos a tu WhatsApp, pedidos rápidos o reservas
                    sin fricción desde el celular.
                  </p>
                  <div className="mt-6 flex items-center gap-2 font-mono text-xs text-white/80">
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </motion.span>
                    <span>WhatsApp Directo &middot; Citas &middot; Pedidos</span>
                  </div>
                </div>
              </div>
            </ThreeDCard>
          </div>

          {/* Card 3: 5 columns */}
          <div className="md:col-span-5">
            <ThreeDCard className="p-8 md:p-10">
              <div className="flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04]"
                  >
                    <Cpu className="h-5 w-5 text-white" />
                  </motion.div>
                  <span className="font-mono text-xs text-[#9496A1]">
                    3D // 03
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Diseño Bonito a Precio Económico
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9496A1]">
                    Hacemos que tu emprendimiento o empresa proyecte calidad de
                    primer nivel con inversión accesible y trato directo, sin
                    intermediarios.
                  </p>
                  <div className="mt-6 flex items-center gap-2 font-mono text-xs text-white/80">
                    <motion.span
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    >
                      <Zap className="h-3.5 w-3.5" />
                    </motion.span>
                    <span>A Medida &middot; Económico &middot; Entrega Rápida</span>
                  </div>
                </div>
              </div>
            </ThreeDCard>
          </div>

          {/* Card 4: 7 columns */}
          <div className="md:col-span-7">
            <ThreeDCard className="p-8 md:p-10">
              <div className="flex h-full flex-col justify-between gap-8 md:flex-row md:items-center">
                <div className="max-w-md">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04]"
                  >
                    <ShieldCheck className="h-5 w-5 text-white" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Rápida, Visible en Google y Escalable
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9496A1]">
                    Tu página carga al instante en cualquier teléfono, aparece en
                    búsquedas locales y está construida con código limpio para
                    agregar nuevas funciones conforme crezca tu negocio.
                  </p>
                </div>

                {/* Tactile animated performance panel */}
                <div className="w-full shrink-0 rounded-2xl border border-white/[0.08] bg-[#060608]/90 p-5 md:w-72">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
                    <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] text-[#9496A1]">
                      <Terminal className="h-3.5 w-3.5 shrink-0" />
                      TU WEB EN VIVO
                    </span>
                    <motion.span
                      animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    />
                  </div>
                  <div className="mt-4 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#9496A1]">VELOCIDAD</span>
                      <span className="whitespace-nowrap text-white">99 / 100</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#9496A1]">MÓVIL</span>
                      <span className="whitespace-nowrap text-white">100%</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#9496A1]">ESTADO</span>
                      <span className="whitespace-nowrap text-emerald-400">ESCALABLE</span>
                    </div>
                    {/* Live throughput bar */}
                    <div className="pt-1">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          animate={{ x: ['-100%', '220%'] }}
                          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ThreeDCard>
          </div>
        </SpotlightGrid>
      </section>

      {/* Interactive Sector Preview (Tabs) & Pricing (lazy-loaded below the fold) */}
      <Suspense fallback={null}>
        <div className="defer-section">
          <SectorPreviewSection />
        </div>
        <div className="defer-section">
          <PricingSection />
        </div>
      </Suspense>

      {/* Architecture / Process Scroll Timeline */}
      <section
        id="proceso"
        className="defer-section relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:scroll-mt-28 md:py-24"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
                04 // Cómo Trabajamos
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
                Tu web lista sin complicaciones ni esperas.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#9496A1] md:text-base">
                Como desarrollador independiente te acompaño paso a paso, con
                comunicación directa y entregas claras para que te enfoques en
                atender a tus clientes.
              </p>
            </div>
          </div>

          <div ref={timelineRef} className="relative md:col-span-7">
            {/* Static track */}
            <div className="absolute bottom-2 left-4 top-2 w-px bg-white/[0.08]" />
            {/* Scroll-linked animated progress rail */}
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-white via-white/70 to-white/20"
            />

            <div className="space-y-8">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-12"
                >
                  <motion.div
                    initial={{ backgroundColor: '#060608', borderColor: 'rgba(255,255,255,0.35)' }}
                    whileInView={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(255,255,255,0.9)' }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration: 0.35 }}
                    className="absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full border ring-4 ring-[#060608]"
                  />
                  <div className="rounded-[20px] border border-white/[0.08] bg-[#0E0E12] p-7 transition-colors hover:border-white/[0.16]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white/80">
                        {step.index}
                      </span>
                      <span className="font-mono text-[11px] tracking-wider text-[#9496A1]">
                        {step.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9496A1]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Direct WhatsApp Quote Form + Footer (lazy-loaded) */}
      <Suspense fallback={null}>
        <div className="defer-section">
          <FaqAndContactSection />
        </div>
      </Suspense>

      {/* Floating High-Contrast WhatsApp Button (appears after Robot Hero) */}
      <AnimatePresence>
        {isPastHero && (
          <motion.a
            href={`https://wa.me/51981485399?text=${encodeURIComponent(
              '¡Hola, ALKANITE! Vi su página web y me gustaría recibir información sobre sus servicios. Estoy interesado/a en desarrollar una página web a medida para mi negocio. ¿Podrían orientarme?'
            )}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Escribir por WhatsApp"
            initial={{ opacity: 0, scale: 0.75, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            whileHover={{ y: -4, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F4F6] text-[#060608] shadow-[0_0_35px_rgba(255,255,255,0.28)] transition-colors hover:bg-white sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
          >
            {/* Subtle monochrome pulse ring */}
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.42, 1.42], opacity: [0.45, 0, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 rounded-full border border-white/60"
            />
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="relative z-10 h-7 w-7 sm:h-8 sm:w-8"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.5.23.58.36.08.13.08.76-.16 1.44Z" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

export default App;
