'use client';

import React, { useCallback } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import {
  PLANOS_RECORRENTES,
  SERVICOS_AVULSOS,
  buildWhatsAppUrl,
} from '@/data/academia';
import { useMobileAutoCarousel } from '@/lib/useMobileAutoCarousel';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function PlanosSection() {
  const anualIndex = Math.max(
    0,
    PLANOS_RECORRENTES.findIndex((p) => p.destaque === 'anual')
  );

  const getPlanAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Plano ${idx + 1} de ${total}: ${PLANOS_RECORRENTES[idx]?.nome ?? ''}`,
    []
  );

  const getServicoAnnouncement = useCallback(
    (idx: number, total: number) =>
      `Serviço ${idx + 1} de ${total}: ${SERVICOS_AVULSOS[idx]?.nome ?? ''}`,
    []
  );

  const plansCarousel = useMobileAutoCarousel({
    itemCount: PLANOS_RECORRENTES.length,
    initialIndex: anualIndex,
    intervalMs: 4500,
    align: 'center',
    getAnnouncement: getPlanAnnouncement,
  });

  const servicosCarousel = useMobileAutoCarousel({
    itemCount: SERVICOS_AVULSOS.length,
    initialIndex: 1,
    intervalMs: 3800,
    align: 'center',
    getAnnouncement: getServicoAnnouncement,
  });

  return (
    <section
      id="planos"
      aria-labelledby="planos-heading"
      className="scroll-mt-20 overflow-x-clip bg-mineral-50 py-14 text-ink sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="grid grid-cols-1 items-end gap-4 pb-7 sm:gap-6 sm:pb-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2
              id="planos-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.01em] text-petrol-950"
            >
              Planos diretos, sem letras miúdas.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-[44ch] text-sm leading-relaxed text-ink-muted sm:text-base lg:ml-auto">
              Escolha o contrato recorrente ideal ou comece com uma diária.
              Fale direto com nossa recepção no WhatsApp com a mensagem já
              pronta.
            </p>
          </div>
        </motion.div>

        {/* MOBILE ONLY: Quick 3-plan selector bar with sliding Motion pill */}
        <div
          className="mb-4 rounded-xl border border-petrol-950/12 bg-mineral-100 p-1.5 lg:hidden"
          {...plansCarousel.interactionHandlers}
        >
          <div
            role="tablist"
            aria-label="Selecionar plano para centralizar"
            className="grid grid-cols-3 gap-2"
          >
            {PLANOS_RECORRENTES.map((plano, idx) => {
              const ativo = plansCarousel.activeIndex === idx;
              return (
                <button
                  key={plano.id}
                  type="button"
                  role="tab"
                  aria-selected={ativo}
                  onClick={() => plansCarousel.handleSelect(idx)}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-lg px-2 py-1.5 transition-colors ${
                    ativo
                      ? 'text-ink-light'
                      : 'text-petrol-950/75 hover:text-petrol-950'
                  }`}
                >
                  {ativo && (
                    <motion.span
                      layoutId="mobile-plan-pill"
                      transition={{ duration: 0.28, ease: EASE_EXPO }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-petrol-950"
                    />
                  )}
                  <span className="relative z-10 font-display text-sm font-bold uppercase tracking-wider">
                    {plano.nomeCurto}
                  </span>
                  <span
                    className={`tabular-nums relative z-10 text-[11px] font-bold ${
                      ativo ? 'text-volt' : 'text-petrol-700'
                    }`}
                  >
                    R$ {plano.precoInteiro},{plano.precoCentavos}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Auto-advancing centered carousel on mobile (< lg) -> 3 aligned columns on desktop */}
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Planos recorrentes da Academia Athenas Gym"
          {...plansCarousel.interactionHandlers}
        >
          <div
            ref={plansCarousel.trackRef}
            className="athenas-carousel-track -mx-5 items-stretch gap-4 px-[10vw] py-2 sm:px-[16vw] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:py-0"
          >
            {PLANOS_RECORRENTES.map((plano, idx) => {
              const isDestaque = plano.destaque === 'anual';
              const isCenteredMobile = plansCarousel.activeIndex === idx;
              const whatsUrl = buildWhatsAppUrl(plano.whatsappMensagem);

              return (
                <article
                  key={plano.id}
                  ref={(el) => {
                    plansCarousel.itemRefs.current[idx] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} de ${PLANOS_RECORRENTES.length}: ${plano.nome}`}
                  onClick={() => {
                    if (plansCarousel.activeIndex !== idx) {
                      plansCarousel.handleSelect(idx);
                    }
                  }}
                  className={`flex w-[78vw] max-w-[320px] shrink-0 snap-center flex-col justify-between rounded-xl border p-6 transition-[transform,opacity] duration-200 sm:p-8 lg:w-auto lg:max-w-none lg:scale-100 lg:opacity-100 ${
                    isCenteredMobile
                      ? 'scale-100 opacity-100'
                      : 'scale-[0.96] opacity-80'
                  } ${
                    isDestaque
                      ? 'border-volt bg-petrol-950 text-ink-light shadow-xl'
                      : 'border-petrol-950/12 bg-mineral-100 text-ink'
                  }`}
                >
                  <div>
                    <div className="mb-3 flex min-h-[26px] items-center">
                      {plano.badge ? (
                        <span
                          className={`inline-flex max-w-full rounded px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-wider ${
                            isDestaque
                              ? 'bg-volt text-volt-ink'
                              : 'bg-petrol-950/10 text-petrol-900'
                          }`}
                        >
                          {plano.badge}
                        </span>
                      ) : (
                        <span className="inline-flex rounded bg-petrol-950/5 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-ink-muted">
                          Recorrente 6x
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-display text-3xl font-extrabold uppercase leading-none tracking-tight ${
                        isDestaque ? 'text-ink-light' : 'text-petrol-950'
                      }`}
                    >
                      {plano.nome}
                    </h3>

                    <p
                      className={`mt-2 min-h-[2.5rem] text-sm leading-snug ${
                        isDestaque ? 'text-ink-light-muted' : 'text-ink-muted'
                      }`}
                    >
                      {plano.subtitulo}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1 sm:mt-7">
                      <span
                        className={`text-sm font-bold ${
                          isDestaque ? 'text-volt' : 'text-petrol-800'
                        }`}
                      >
                        R$
                      </span>
                      <span
                        className={`tabular-nums font-display text-5xl font-extrabold leading-none tracking-tight sm:text-6xl ${
                          isDestaque ? 'text-ink-light' : 'text-petrol-950'
                        }`}
                      >
                        {plano.precoInteiro}
                      </span>
                      <span
                        className={`tabular-nums font-display text-2xl font-bold leading-none sm:text-3xl ${
                          isDestaque ? 'text-volt' : 'text-petrol-800'
                        }`}
                      >
                        ,{plano.precoCentavos}
                      </span>
                      <span
                        className={`ml-1 text-sm font-semibold ${
                          isDestaque ? 'text-ink-light-muted' : 'text-ink-muted'
                        }`}
                      >
                        {plano.periodo}
                      </span>
                    </div>

                    <p
                      className={`tabular-nums mt-2 text-xs font-medium ${
                        isDestaque ? 'text-ink-light-muted' : 'text-ink-muted'
                      }`}
                    >
                      {plano.total}
                    </p>

                    <ul
                      className={`mt-5 space-y-2.5 border-t pt-5 text-sm sm:mt-7 sm:space-y-3 sm:pt-6 ${
                        isDestaque
                          ? 'border-ink-light/12 text-ink-light/90'
                          : 'border-petrol-950/10 text-ink'
                      }`}
                    >
                      {plano.beneficios.map((beneficio) => (
                        <li key={beneficio} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDestaque ? 'text-volt' : 'text-petrol-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <motion.a
                      whileTap={{ scale: 0.985 }}
                      href={whatsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-extrabold uppercase tracking-wider transition-transform duration-150 hover:-translate-y-0.5 ${
                        isDestaque
                          ? 'bg-volt text-volt-ink hover:bg-volt-hover'
                          : 'bg-petrol-950 text-ink-light hover:bg-petrol-800'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{plano.ctaLabel}</span>
                    </motion.a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {plansCarousel.announcement}
          </p>

          <div className="mt-4 flex items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={plansCarousel.handlePrev}
              aria-label="Plano anterior"
              className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-md border border-petrol-950/15 bg-mineral-100 text-petrol-950 transition-colors hover:border-petrol-950 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <nav aria-label="Escolher plano" className="flex items-center gap-2">
              {PLANOS_RECORRENTES.map((plano, idx) => {
                const isActive = idx === plansCarousel.activeIndex;
                return (
                  <button
                    key={plano.id}
                    type="button"
                    aria-current={isActive ? 'true' : undefined}
                    aria-label={`Ver ${plano.nome}`}
                    onClick={() => plansCarousel.handleSelect(idx)}
                    className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-full"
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
              onClick={plansCarousel.handleNext}
              aria-label="Próximo plano"
              className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-md border border-petrol-950/15 bg-mineral-100 text-petrol-950 transition-colors hover:border-petrol-950 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Diária & Avaliações: Centered peek auto-carousel on mobile -> rows on desktop */}
        <div
          className="mt-10 overflow-hidden rounded-xl border border-petrol-950/12 bg-mineral-100 py-5 md:p-8 lg:mt-14"
          {...servicosCarousel.interactionHandlers}
        >
          <div className="flex items-end justify-between gap-2 px-5 pb-4 md:px-0 md:pb-6">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-petrol-950 sm:text-3xl">
                Diária e Avaliações Físicas
              </h3>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Serviços avulsos à vista. Agende direto pelo WhatsApp.
              </p>
            </div>
            <span className="tabular-nums shrink-0 text-[11px] font-bold uppercase tracking-wider text-petrol-900 md:hidden">
              0{servicosCarousel.activeIndex + 1}/0{SERVICOS_AVULSOS.length}
            </span>
          </div>

          <div
            ref={servicosCarousel.trackRef}
            className="athenas-carousel-track gap-3 px-[12vw] pb-1 sm:px-[18vw] md:block md:divide-y md:divide-petrol-950/10 md:overflow-visible md:border-t md:border-petrol-950/10 md:px-0 md:pb-0"
          >
            {SERVICOS_AVULSOS.map((servico, idx) => {
              const isCentered = idx === servicosCarousel.activeIndex;
              return (
                <div
                  key={servico.id}
                  ref={(el) => {
                    servicosCarousel.itemRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (servicosCarousel.activeIndex !== idx) {
                      servicosCarousel.handleSelect(idx);
                    }
                  }}
                  className={`flex w-[70vw] max-w-[290px] shrink-0 snap-center flex-col justify-between gap-3 rounded-lg border bg-mineral-50 p-4 transition-[transform,opacity,border-color] duration-200 md:w-auto md:max-w-none md:scale-100 md:flex-row md:items-center md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-5 md:opacity-100 md:first:pt-5 md:last:pb-0 ${
                    isCentered
                      ? 'scale-100 border-petrol-950/30 opacity-100'
                      : 'scale-[0.96] border-petrol-950/10 opacity-75'
                  }`}
                >
                  <div className="max-w-[54ch]">
                    <p className="text-sm font-bold text-petrol-950 sm:text-base">
                      {servico.nome}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                      {servico.descricao}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 md:justify-end md:gap-4">
                    <span className="tabular-nums whitespace-nowrap font-display text-xl font-extrabold text-petrol-950 sm:text-2xl md:text-3xl">
                      {servico.preco}
                    </span>
                    <a
                      href={buildWhatsAppUrl(servico.whatsappMensagem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-petrol-950/20 bg-mineral-50 px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-petrol-950 transition-colors hover:border-petrol-950 hover:bg-petrol-950 hover:text-ink-light md:px-4"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {servicosCarousel.announcement}
          </p>

          <nav
            aria-label="Escolher serviço avulso"
            className="mt-3 flex items-center justify-center gap-2 md:hidden"
          >
            {SERVICOS_AVULSOS.map((servico, idx) => {
              const isActive = idx === servicosCarousel.activeIndex;
              return (
                <button
                  key={servico.id}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Ver ${servico.nome}`}
                  onClick={() => servicosCarousel.handleSelect(idx)}
                  className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-full"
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
