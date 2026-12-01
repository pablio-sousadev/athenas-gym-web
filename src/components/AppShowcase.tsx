'use client';

import React, { useCallback } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarCheck,
  Dumbbell,
  QrCode,
  ShoppingBag,
} from 'lucide-react';
import { ACADEMIA } from '@/data/academia';
import { useMobileAutoCarousel } from '@/lib/useMobileAutoCarousel';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

const RECURSOS_APP = [
  {
    id: 'reservas',
    icon: CalendarCheck,
    titulo: 'Reserva de coletivas',
    texto: 'Garanta sua bike no Spinning ou vaga nas turmas do dia em segundos.',
  },
  {
    id: 'treino',
    icon: Dumbbell,
    titulo: 'Treino sempre à mão',
    texto: 'Visualize sua ficha de musculação, séries e cargas no celular.',
  },
  {
    id: 'rotina',
    icon: QrCode,
    titulo: 'Rotina organizada',
    texto: 'Acompanhe frequência, avaliações físicas e avisos da unidade.',
  },
];

export function AppShowcase() {
  const getRecursoAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Recurso do App ${idx + 1} de ${total}: ${
        RECURSOS_APP[idx]?.titulo ?? ''
      }`,
    []
  );

  const appCardsCarousel = useMobileAutoCarousel({
    itemCount: RECURSOS_APP.length,
    initialIndex: 1,
    intervalMs: 3600,
    align: 'center',
    getAnnouncement: getRecursoAnnouncement,
  });

  return (
    <section
      id="app"
      aria-labelledby="app-heading"
      className="scroll-mt-20 overflow-x-clip bg-petrol-900 py-14 text-ink-light sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy, App feature cards & Official Store downloads */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
            className="lg:col-span-7"
          >
            <h2
              id="app-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.01em] text-ink-light"
            >
              Seu treino e suas aulas no{' '}
              <span className="text-volt">App Athenas Gym</span>.
            </h2>

            <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-ink-light-muted sm:mt-5 sm:text-lg">
              Baixe o aplicativo oficial para acompanhar sua ficha de treino,
              reservar horário nas aulas coletivas e organizar sua rotina sem
              burocracia.
            </p>

            {/* Centered peek auto-carousel on mobile (< sm) -> 3 cols on desktop */}
            <div className="mt-6 sm:mt-8" {...appCardsCarousel.interactionHandlers}>
              <div
                ref={appCardsCarousel.trackRef}
                className="athenas-carousel-track -mx-5 gap-3 px-[11vw] pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0"
              >
                {RECURSOS_APP.map((item, idx) => {
                  const Icon = item.icon;
                  const isCentered = idx === appCardsCarousel.activeIndex;
                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        appCardsCarousel.itemRefs.current[idx] = el;
                      }}
                      onClick={() => {
                        if (appCardsCarousel.activeIndex !== idx) {
                          appCardsCarousel.handleSelect(idx);
                        }
                      }}
                      className={`flex w-[78vw] max-w-[290px] shrink-0 snap-center flex-col gap-1.5 rounded-lg border p-4 transition-[transform,opacity,border-color] duration-200 sm:w-auto sm:max-w-none sm:scale-100 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:opacity-100 ${
                        isCentered
                          ? 'scale-100 border-volt/45 bg-petrol-950/75 opacity-100'
                          : 'scale-[0.96] border-ink-light/10 bg-petrol-950/45 opacity-75'
                      }`}
                    >
                      <Icon className="h-5 w-5 text-volt" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-ink-light">
                        {item.titulo}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink-light-muted sm:text-sm">
                        {item.texto}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                {appCardsCarousel.announcement}
              </p>

              <nav
                aria-label="Escolher recurso do aplicativo"
                className="mt-3 flex items-center justify-center gap-2 sm:hidden"
              >
                {RECURSOS_APP.map((item, idx) => {
                  const isActive = idx === appCardsCarousel.activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={`Ver ${item.titulo}`}
                      onClick={() => appCardsCarousel.handleSelect(idx)}
                      className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-full"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                          isActive ? 'w-6 bg-volt' : 'w-1.5 bg-ink-light/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <motion.a
                whileTap={{ scale: 0.985 }}
                href={ACADEMIA.app.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-volt px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-volt-ink transition-transform duration-150 hover:-translate-y-0.5 hover:bg-volt-hover sm:min-h-[52px]"
              >
                <span>Baixar na App Store</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
              <motion.a
                whileTap={{ scale: 0.985 }}
                href={ACADEMIA.app.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-ink-light/25 bg-petrol-950/60 px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink-light transition-colors hover:border-volt hover:text-volt sm:min-h-[52px]"
              >
                <span>Baixar no Google Play</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-lg border border-ink-light/12 bg-petrol-950/55 px-4 py-3 text-xs text-ink-light-muted sm:mt-9 sm:py-3.5 sm:text-sm">
              <ShoppingBag
                className="mt-0.5 h-4 w-4 shrink-0 text-volt"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-ink-light">
                  Conveniência na recepção:
                </strong>{' '}
                suplementação selecionada disponível direto na unidade (Whey
                Protein, Creatina e Super Coffee) para praticidade antes ou
                depois do treino.
              </p>
            </div>
          </motion.div>

          {/* Right column: Real App lifestyle photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-ink-light/15 bg-petrol-950 shadow-2xl">
              <picture>
                <source srcSet="/images/app-usuario.webp" type="image/webp" />
                <img
                  src="/images/app-usuario.jpg"
                  alt="Aluno da Academia Athenas Gym segurando smartphone com a agenda oficial do aplicativo na tela"
                  width={819}
                  height={1024}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </picture>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
