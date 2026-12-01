'use client';

import React, { useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DIFERENCIAIS_UNIDADE,
  ESTRUTURA_FOTOS,
  buildWhatsAppUrl,
} from '@/data/academia';
import { useMobileAutoCarousel } from '@/lib/useMobileAutoCarousel';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function EstruturaShowcase() {
  const [sparda, geral, cardio, escadas, pesolivre] = ESTRUTURA_FOTOS;
  const visitaUrl = buildWhatsAppUrl(
    'Olá! Vi as fotos da estrutura da Athenas Gym e quero agendar uma visita presencial.'
  );

  const getPhotoAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Foto ${idx + 1} de ${total}: ${ESTRUTURA_FOTOS[idx]?.titulo ?? ''}`,
    []
  );

  const getDifAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Diferencial ${idx + 1} de ${total}: ${
        DIFERENCIAIS_UNIDADE[idx]?.titulo ?? ''
      }`,
    []
  );

  const photosCarousel = useMobileAutoCarousel({
    itemCount: ESTRUTURA_FOTOS.length,
    intervalMs: 3600,
    align: 'center',
    getAnnouncement: getPhotoAnnouncement,
  });

  const difCarousel = useMobileAutoCarousel({
    itemCount: DIFERENCIAIS_UNIDADE.length,
    intervalMs: 3400,
    align: 'center',
    getAnnouncement: getDifAnnouncement,
  });

  return (
    <section
      id="estrutura"
      aria-labelledby="estrutura-heading"
      className="scroll-mt-20 bg-mineral-50 py-14 text-ink sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Asymmetric section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="grid grid-cols-1 items-end gap-4 pb-8 sm:gap-6 sm:pb-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2
              id="estrutura-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.01em] text-petrol-950"
            >
              Estrutura real de ponta a ponta.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 sm:gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[44ch] text-sm leading-relaxed text-ink-muted sm:text-base">
              Fotos reais da nossa unidade no Centro. Pé-direito alto,
              iluminação linear, linha articulada Sparda e área de cardio ampla
              para treinar sem espera.
            </p>
            <a
              href={visitaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-extrabold uppercase tracking-wider text-petrol-900 underline decoration-volt decoration-2 underline-offset-4 transition-colors hover:text-petrol-700"
            >
              <span>Agendar visita no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* MOBILE ONLY: Auto-advancing centered photo carousel (< lg) */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Fotos reais da estrutura da Academia Athenas Gym"
          className="lg:hidden"
          {...photosCarousel.interactionHandlers}
        >
          <div
            ref={photosCarousel.trackRef}
            className="athenas-carousel-track -mx-5 gap-3.5 px-[10vw] py-1 sm:px-[16vw]"
          >
            {ESTRUTURA_FOTOS.map((foto, idx) => {
              const isCentered = idx === photosCarousel.activeIndex;
              return (
                <div
                  key={foto.id}
                  ref={(el) => {
                    photosCarousel.itemRefs.current[idx] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${ESTRUTURA_FOTOS.length}: ${foto.titulo}`}
                  className={`w-[80vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-xl bg-petrol-950 transition-[transform,opacity] duration-200 ${
                    isCentered ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-85'
                  }`}
                >
                  <picture>
                    <source srcSet={foto.webp} type="image/webp" />
                    <img
                      src={foto.jpg}
                      alt={foto.alt}
                      width={foto.width}
                      height={foto.height}
                      loading="lazy"
                      className="aspect-[4/4] w-full object-cover object-center"
                    />
                  </picture>
                </div>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {photosCarousel.announcement}
          </p>

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={photosCarousel.handlePrev}
              aria-label="Foto anterior da estrutura"
              className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-md border border-petrol-950/15 bg-mineral-100 text-petrol-950 transition-colors hover:border-petrol-950 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <nav
              aria-label="Escolher foto da estrutura"
              className="flex items-center gap-2"
            >
              {ESTRUTURA_FOTOS.map((foto, idx) => {
                const isActive = idx === photosCarousel.activeIndex;
                return (
                  <button
                    key={foto.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`Ir para foto ${idx + 1}: ${foto.titulo}`}
                    onClick={() => photosCarousel.handleSelect(idx)}
                    className="inline-flex min-h-[44px] min-w-[26px] touch-manipulation items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${
                        isActive
                          ? 'w-7 bg-petrol-950 ring-1 ring-volt'
                          : 'w-2 bg-petrol-950/25'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={photosCarousel.handleNext}
              aria-label="Próxima foto da estrutura"
              className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-md border border-petrol-950/15 bg-mineral-100 text-petrol-950 transition-colors hover:border-petrol-950 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* DESKTOP ONLY: Asymmetric Bento Grid (>= lg) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          className="hidden lg:grid lg:grid-cols-12 lg:gap-5"
        >
          <div className="group overflow-hidden rounded-xl bg-petrol-950 lg:col-span-5 lg:row-span-2">
            <picture>
              <source srcSet={sparda.webp} type="image/webp" />
              <img
                src={sparda.jpg}
                alt={sparda.alt}
                width={sparda.width}
                height={sparda.height}
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </picture>
          </div>

          <div className="group overflow-hidden rounded-xl bg-petrol-950 lg:col-span-4">
            <picture>
              <source srcSet={geral.webp} type="image/webp" />
              <img
                src={geral.jpg}
                alt={geral.alt}
                width={geral.width}
                height={geral.height}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </picture>
          </div>

          <div className="group overflow-hidden rounded-xl bg-petrol-950 lg:col-span-3">
            <picture>
              <source srcSet={escadas.webp} type="image/webp" />
              <img
                src={escadas.jpg}
                alt={escadas.alt}
                width={escadas.width}
                height={escadas.height}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </picture>
          </div>

          <div className="group overflow-hidden rounded-xl bg-petrol-950 lg:col-span-4">
            <picture>
              <source srcSet={cardio.webp} type="image/webp" />
              <img
                src={cardio.jpg}
                alt={cardio.alt}
                width={cardio.width}
                height={cardio.height}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </picture>
          </div>

          <div className="group overflow-hidden rounded-xl bg-petrol-950 lg:col-span-3">
            <picture>
              <source srcSet={pesolivre.webp} type="image/webp" />
              <img
                src={pesolivre.jpg}
                alt={pesolivre.alt}
                width={pesolivre.width}
                height={pesolivre.height}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </picture>
          </div>
        </motion.div>

        {/* Differentials: Centered peek auto-carousel on mobile (< lg) -> 5-col grid on desktop */}
        <div
          className="mt-10 border-t border-petrol-950/15 pt-7 lg:mt-14 lg:pt-10"
          {...difCarousel.interactionHandlers}
        >
          <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted lg:hidden">
            <span>Diferenciais da unidade</span>
            <span className="tabular-nums text-petrol-900">
              0{difCarousel.activeIndex + 1}/0{DIFERENCIAIS_UNIDADE.length}
            </span>
          </div>

          <div
            ref={difCarousel.trackRef}
            className="athenas-carousel-track -mx-5 gap-3 px-[11vw] pb-1 sm:px-[18vw] lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-8 lg:overflow-visible lg:px-0"
          >
            {DIFERENCIAIS_UNIDADE.map((item, idx) => {
              const isCentered = idx === difCarousel.activeIndex;
              return (
                <div
                  key={item.numero}
                  ref={(el) => {
                    difCarousel.itemRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (difCarousel.activeIndex !== idx) {
                      difCarousel.handleSelect(idx);
                    }
                  }}
                  className={`flex w-[76vw] max-w-[288px] shrink-0 snap-center flex-col rounded-lg border p-4 transition-[transform,opacity,border-color] duration-200 lg:w-auto lg:max-w-none lg:scale-100 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 ${
                    isCentered
                      ? 'scale-100 border-petrol-950/30 bg-mineral-100 opacity-100'
                      : 'scale-[0.96] border-petrol-950/10 bg-mineral-100/70 opacity-75'
                  }`}
                >
                  <span className="tabular-nums font-display text-lg font-bold text-petrol-700 lg:text-xl">
                    {item.numero}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold uppercase leading-tight text-petrol-950 lg:mt-2 lg:text-2xl">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted lg:mt-2 lg:text-sm">
                    {item.descricao}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {difCarousel.announcement}
          </p>

          <nav
            aria-label="Escolher diferencial da unidade"
            className="mt-3 flex items-center justify-center gap-2 lg:hidden"
          >
            {DIFERENCIAIS_UNIDADE.map((item, idx) => {
              const isActive = idx === difCarousel.activeIndex;
              return (
                <button
                  key={item.numero}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Ver diferencial ${idx + 1}: ${item.titulo}`}
                  onClick={() => difCarousel.handleSelect(idx)}
                  className="inline-flex min-h-[44px] min-w-[30px] touch-manipulation items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                      isActive ? 'w-6 bg-petrol-950' : 'w-1.5 bg-petrol-950/25'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
