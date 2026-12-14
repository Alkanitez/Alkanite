import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import { AlkaniteLogoMark, AlkaniteWordmark } from '../ui/AlkaniteWordmark';

const WHATSAPP_NUMBER = '51981485399';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  '¡Hola, ALKANITE! Vi su página web y me gustaría recibir información sobre sus servicios. Estoy interesado/a en desarrollar una página web a medida para mi negocio. ¿Podrían orientarme?'
)}`;

const FAQS = [
  {
    q: '¿En cuántos días está lista mi página web?',
    a: 'Una Landing Esencial suele estar lista en 5 a 7 días hábiles. Una Web de Negocio con catálogo o reservas toma entre 10 y 14 días según la cantidad de contenido.',
  },
  {
    q: '¿Es un pago único o tengo que pagar mensualidades?',
    a: 'El desarrollo es un pago único y económico. Solo se renueva anualmente el dominio y hosting si decides tenerlo a tu nombre (te asesoro para que sea tuyo al 100%).',
  },
  {
    q: '¿Puedo empezar con algo sencillo y escalar después?',
    a: 'Sí. Toda web se construye con código limpio y modular para que puedas sumar catálogo, carrito, reservas o nuevas secciones cuando tu negocio crezca.',
  },
  {
    q: '¿Cómo funciona en celulares y qué pasa con WhatsApp?',
    a: 'Se diseña primero para celular, porque más del 80% de tus clientes entrará desde ahí. Tus botones conectan directo a tu WhatsApp para cerrar ventas al instante.',
  },
];

export function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:scroll-mt-28 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
              05 // Preguntas Frecuentes
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
              Resuelve tus dudas antes de empezar.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9496A1]">
              Sin letra chica. Si tienes otra pregunta, escríbeme directo por
              WhatsApp y te respondo hoy mismo.
            </p>
          </div>

          <div className="space-y-3 md:col-span-7">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0E12] transition-colors hover:border-white/[0.16]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9496A1] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="border-t border-white/[0.06] px-6 pb-5 pt-4 text-sm leading-relaxed text-[#9496A1]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* High-Conversion WhatsApp Quote Footer */}
      <footer id="contacto" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-8 sm:px-6 md:scroll-mt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0E0E12] p-7 sm:p-10 md:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="font-mono text-xs tracking-widest text-[#9496A1] uppercase">
                06 // Cotización Directa
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
                ¿Listo para tener una web que realmente venda?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9496A1] md:text-base">
                Escríbeme directo con un clic. Trato directo con el
                desarrollador, presupuesto económico y entrega rápida.
              </p>

              <div className="mt-6 flex items-center gap-3 font-mono text-xs text-[#9496A1]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span>WHATSAPP DIRECTO: +51 981 485 399</span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#F4F4F6] px-7 py-4 text-sm font-semibold text-[#060608] shadow-[0_0_30px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.02] hover:bg-white sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Solicitar información por WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-[#9496A1] sm:flex-row">
          <div className="flex items-center gap-3 text-white">
            <AlkaniteLogoMark className="h-6 w-6" />
            <AlkaniteWordmark className="h-3 w-auto" />
            <span className="font-sans font-normal text-[#9496A1]">
              &copy; {new Date().getFullYear()}
            </span>
          </div>
          <div className="text-center font-mono text-[11px]">
            SOLUCIONES WEB A MEDIDA PARA NEGOCIOS
          </div>
        </div>
      </footer>
    </>
  );
}
