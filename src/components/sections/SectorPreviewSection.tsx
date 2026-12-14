import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Scissors,
  Utensils,
} from 'lucide-react';
import { ThreeDCard } from '../ui/ThreeDCard';

const WHATSAPP_NUMBER = '51981485399';

interface SectorItem {
  id: string;
  label: string;
  icon: typeof Utensils;
  headline: string;
  description: string;
  features: string[];
  previewTitle: string;
  previewBadge: string;
  previewItems: { name: string; meta: string }[];
}

const SECTORS: SectorItem[] = [
  {
    id: 'restaurantes',
    label: 'Restaurantes',
    icon: Utensils,
    headline: 'Carta digital viva y pedidos directos sin comisiones.',
    description:
      'Muestra tus platos con fotos atractivas, horarios, ubicación en mapa y botón directo para reservar mesa o pedir por WhatsApp.',
    features: [
      'Menú por categorías actualizado al instante',
      'Botón de pedido o reserva en 1 clic',
      'QR listo para mesas y Google Maps integrado',
    ],
    previewTitle: 'BRASA & FUEGO',
    previewBadge: 'CARTA DIGITAL',
    previewItems: [
      { name: 'Lomo Saltado Clásico', meta: 'Pedido directo · 1 clic' },
      { name: 'Reserva Mesa (4 personas)', meta: 'Confirmación WhatsApp' },
      { name: 'Promoción Almuerzo', meta: 'Activo hoy' },
    ],
  },
  {
    id: 'tiendas',
    label: 'Tiendas & Ropa',
    icon: ShoppingBag,
    headline: 'Catálogo elegante para vender tus prendas y productos 24/7.',
    description:
      'Ideal para galerías de ropa, boutiques y tiendas físicas que quieren mostrar stock, tallas y recibir pedidos ordenados.',
    features: [
      'Catálogo filtrable por categorías y tallas',
      'Carrito que envía el pedido listo a tu WhatsApp',
      'Galería optimizada para fotos de celular',
    ],
    previewTitle: 'ATELIER STUDIO',
    previewBadge: 'CATÁLOGO WEB',
    previewItems: [
      { name: 'Casaca Oversize Negra', meta: 'Tallas S · M · L' },
      { name: 'Polera Heavyweight', meta: 'Envío mismo día' },
      { name: 'Pedido en Carrito (2)', meta: 'Enviar a WhatsApp' },
    ],
  },
  {
    id: 'clinicas',
    label: 'Clínicas & Vet',
    icon: CalendarCheck,
    headline: 'Confianza médica y agenda de citas sin llamadas perdidas.',
    description:
      'Proyecta seriedad para clínicas, consultorios y veterinarias con especialidades claras, equipo y reserva rápida.',
    features: [
      'Lista de especialidades y servicios médicos',
      'Solicitud de cita por horario y sede',
      'Botón de urgencias visible en móviles',
    ],
    previewTitle: 'CLÍNICA & VET NOVA',
    previewBadge: 'CITAS ONLINE',
    previewItems: [
      { name: 'Consulta General / Control', meta: 'Hoy · 4:30 PM' },
      { name: 'Vacunación & Desparasitación', meta: 'Agenda abierta' },
      { name: 'Atención de Urgencias', meta: 'WhatsApp 24h' },
    ],
  },
  {
    id: 'salones',
    label: 'Peluquerías',
    icon: Scissors,
    headline: 'Muestra tus trabajos y llena tu agenda toda la semana.',
    description:
      'Perfecto para barberías, salones de belleza y spas que viven de reservas rápidas y portafolio visual.',
    features: [
      'Galería de cortes, color y resultados reales',
      'Lista de servicios con duración estimada',
      'Reserva directa con tu barbero o estilista',
    ],
    previewTitle: 'KROMA BARBER & HAIR',
    previewBadge: 'RESERVA RÁPIDA',
    previewItems: [
      { name: 'Corte + Perfilado de Barba', meta: '45 min · Reservar' },
      { name: 'Colorimetría & Tratamiento', meta: 'Evaluación gratis' },
      { name: 'Ver Portafolio de Trabajos', meta: 'Galería HD' },
    ],
  },
];

export function SectorPreviewSection() {
  const [activeId, setActiveId] = useState<string>(SECTORS[0].id);
  const activeSector = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0];

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola ALKANITE, me interesa una web a medida para mi negocio del rubro: ${activeSector.label}.`
  )}`;

  return (
    <section id="rubros" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:scroll-mt-28 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 flex flex-col items-center text-center"
      >
        <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
          02 // Ejemplos por Rubro
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
          Así se adapta tu web a lo que vendes.
        </h2>

        {/* Centered single-row futuristic selector dock */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0E0E12]/90 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            const isActive = sector.id === activeId;
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`relative flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                  isActive ? 'text-[#060608]' : 'text-[#9496A1] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sector-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[#F4F4F6] shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{sector.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSector.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {/* Left: Business value & features */}
          <div className="md:col-span-6">
            <ThreeDCard className="p-7 sm:p-9 md:p-10">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <span className="font-mono text-[11px] tracking-widest text-[#9496A1] uppercase">
                    SOLUCIÓN // {activeSector.label}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeSector.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9496A1] sm:text-base">
                    {activeSector.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activeSector.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm text-[#F4F4F6]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F4F4F6] px-5 py-3 text-sm font-semibold text-[#060608] transition-colors hover:bg-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Quiero una web así
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </ThreeDCard>
          </div>

          {/* Right: Interactive mini-mockup card */}
          <div className="md:col-span-6">
            <ThreeDCard className="p-7 sm:p-8" maxTilt={6}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060608]/95 p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-[#9496A1]">
                        {activeSector.previewBadge}
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-white">
                        {activeSector.previewTitle}
                      </div>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  </div>

                  <div className="mt-5 space-y-3">
                    {activeSector.previewItems.map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ x: 4, borderColor: 'rgba(255,255,255,0.2)' }}
                        transition={{ delay: idx * 0.08, duration: 0.3 }}
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-[#0E0E12] px-4 py-3 transition-colors"
                      >
                        <span className="min-w-0 text-xs font-medium text-white sm:text-sm">
                          {item.name}
                        </span>
                        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[#9496A1] sm:text-[11px]">
                          {item.meta}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[11px] text-[#9496A1]">
                  <span>OPTIMIZADA PARA MÓVIL</span>
                  <span className="text-white">WHATSAPP 1-CLIC</span>
                </div>
              </div>
            </ThreeDCard>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
