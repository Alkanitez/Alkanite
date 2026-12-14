import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { ThreeDCard } from '../ui/ThreeDCard';

const WHATSAPP_NUMBER = '51981485399';

const PLANS = [
  {
    name: 'Landing Esencial',
    badge: 'EMPRENDEDORES',
    tagline: 'Presencia profesional rápida para empezar a captar clientes.',
    priceNote: 'Pago único · Económico',
    highlighted: false,
    features: [
      'Diseño a medida 100% adaptable a celular',
      'Sección de servicios, ubicación y horarios',
      'Botón directo a tu WhatsApp',
      'Optimización básica para Google',
    ],
  },
  {
    name: 'Web Negocio & Catálogo',
    badge: 'MÁS ELEGIDO',
    tagline: 'Ideal para tiendas, galerías de ropa, restaurantes y salones.',
    priceNote: 'Mejor relación calidad-precio',
    highlighted: true,
    features: [
      'Todo lo de Landing Esencial',
      'Catálogo de productos, carta o servicios',
      'Carrito / pedidos o reservas directo a WhatsApp',
      'Animaciones fluidas e identidad de marca',
    ],
  },
  {
    name: 'Web Pro & Escalable',
    badge: 'EMPRESAS & CLÍNICAS',
    tagline: 'Pensada para clínicas, veterinarias y negocios en expansión.',
    priceNote: 'Arquitectura lista para crecer',
    highlighted: false,
    features: [
      'Múltiples secciones y páginas internas',
      'Agenda de citas o formularios avanzados',
      'Velocidad optimizada y SEO local completo',
      'Base escalable para futuras integraciones',
    ],
  },
];

export function PricingSection() {
  return (
    <section id="planes" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:scroll-mt-28 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end"
      >
        <div>
          <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
            03 // Planes Claros
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
            Inversión justa,
            <br />
            sin mensualidades ocultas.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#9496A1]">
          Elige el alcance que necesita tu negocio hoy. Siempre podrás escalar
          a nuevas funciones más adelante.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PLANS.map((plan) => {
          const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            `Hola ALKANITE, quiero cotizar el plan "${plan.name}" para mi negocio.`
          )}`;

          return (
            <ThreeDCard
              key={plan.name}
              className={`p-7 sm:p-8 ${
                plan.highlighted ? 'border-white/25 bg-[#121218]' : ''
              }`}
              maxTilt={6}
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase ${
                        plan.highlighted
                          ? 'bg-white text-[#060608] font-semibold'
                          : 'border border-white/[0.1] bg-white/[0.04] text-[#9496A1]'
                      }`}
                    >
                      {plan.highlighted && <Sparkles className="h-3 w-3" />}
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9496A1]">
                    {plan.tagline}
                  </p>

                  <div className="mt-5 border-y border-white/[0.08] py-3 font-mono text-xs text-white/90">
                    {plan.priceNote}
                  </div>

                  <ul className="mt-5 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#D1D3DC]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-[#F4F4F6] text-[#060608] hover:bg-white'
                      : 'border border-white/[0.12] bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]'
                  }`}
                >
                  Consultar precio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </ThreeDCard>
          );
        })}
      </div>
    </section>
  );
}
