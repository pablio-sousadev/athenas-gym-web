'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Clock, MessageCircle, Smartphone } from 'lucide-react';
import { MODALIDADES_COLETIVAS, buildWhatsAppUrl } from '@/data/academia';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function ColetivasSchedule() {
  const [selectedId, setSelectedId] = useState<string>(
    MODALIDADES_COLETIVAS[0].id
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    MODALIDADES_COLETIVAS.forEach((mod) => {
      const panel = panelRefs.current[mod.id];
      if (!panel) return;

      if (mod.id === selectedId) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }

      const handleBeforeMatch = () => {
        setSelectedId(mod.id);
        tabRefs.current[mod.id]?.scrollIntoView({
          block: 'nearest',
          inline: 'nearest',
        });
      };

      panel.addEventListener('beforematch', handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener('beforematch', handleBeforeMatch)
      );
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [selectedId]);

  const selectTab = (id: string, focusTab = false) => {
    setSelectedId(id);
    const btn = tabRefs.current[id];
    if (btn) {
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) btn.focus();
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = MODALIDADES_COLETIVAS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(MODALIDADES_COLETIVAS[nextIndex].id, true);
    }
  };

  const duvidasGradeUrl = buildWhatsAppUrl(
    'Olá! Vi a grade de aulas coletivas no site da Athenas Gym e quero confirmar vagas para uma aula experimental.'
  );

  return (
    <section
      id="coletivas"
      aria-labelledby="coletivas-heading"
      className="scroll-mt-20 bg-petrol-950 py-14 text-ink-light sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="grid grid-cols-1 items-end gap-4 pb-7 sm:gap-6 sm:pb-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2
              id="coletivas-heading"
              className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.01em] text-ink-light"
            >
              Aulas coletivas <span className="text-volt">inclusas</span> na
              sua rotina.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-[46ch] text-sm leading-relaxed text-ink-light-muted sm:text-base lg:ml-auto">
              Sessões de 50 minutos distribuídas da manhã à noite, de segunda a
              sábado. Escolha a modalidade para conferir os horários oficiais.
            </p>
          </div>
        </motion.div>

        {/* Accessible single-row scrollable tablist with sliding Volt underline */}
        <div className="relative border-b border-ink-light/15">
          <div
            role="tablist"
            aria-label="Modalidades de aulas coletivas"
            className="tabs-scroller gap-2 pb-px"
          >
            {MODALIDADES_COLETIVAS.map((mod, index) => {
              const isSelected = mod.id === selectedId;
              return (
                <button
                  key={mod.id}
                  ref={(el) => {
                    tabRefs.current[mod.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${mod.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(mod.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`modality-tab min-h-[48px] whitespace-nowrap px-3.5 py-3 font-display text-lg font-bold uppercase tracking-wide transition-colors sm:px-6 sm:text-2xl ${
                    isSelected
                      ? 'text-volt'
                      : 'text-ink-light-muted hover:text-ink-light'
                  }`}
                >
                  {mod.nome}
                  {isSelected && (
                    <motion.span
                      layoutId="active-modality-underline"
                      transition={{ duration: 0.28, ease: EASE_EXPO }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-volt"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-ink-light-muted sm:hidden">
            Deslize para ver todas as modalidades (Yoga e Spinning).
          </p>
        </div>

        {/* All tabpanels share one CSS Grid cell; styles live on inner wrapper per modern-web-guidance */}
        <div className="mt-6 grid sm:mt-8">
          {MODALIDADES_COLETIVAS.map((mod) => {
            const isSelected = mod.id === selectedId;
            const aulaWhatsAppUrl = buildWhatsAppUrl(
              `Olá! Gostaria de agendar uma aula experimental de ${mod.nome} na Academia Athenas Gym.`
            );

            return (
              <div
                key={mod.id}
                ref={(el) => {
                  panelRefs.current[mod.id] = el;
                }}
                role="tabpanel"
                aria-labelledby={`tab-${mod.id}`}
                tabIndex={isSelected ? 0 : undefined}
                hidden={!isSelected}
                className={`col-start-1 row-start-1 ${
                  isSelected
                    ? 'relative z-10 pointer-events-auto'
                    : 'z-0 pointer-events-none'
                }`}
              >
                <motion.div
                  key={`${mod.id}-${isSelected}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  className="grid grid-cols-1 gap-6 rounded-xl border border-ink-light/12 bg-petrol-900 p-5 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:p-10"
                >
                  {/* Left: Modality info + actions */}
                  <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded bg-volt px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-volt-ink">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {mod.duracao}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-ink-light-muted">
                          {mod.foco}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-4xl font-extrabold uppercase tracking-tight text-ink-light sm:text-5xl">
                        {mod.nome}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ink-light-muted sm:text-base">
                        {mod.descricao}
                      </p>

                      <p className="mt-3 text-sm font-semibold text-volt">
                        {mod.destaque}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <motion.a
                        whileTap={{ scale: 0.985 }}
                        href={aulaWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-volt px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-volt-ink transition-transform duration-150 hover:-translate-y-0.5 hover:bg-volt-hover"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Agendar no WhatsApp</span>
                      </motion.a>
                      <a
                        href="#app"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-ink-light/20 px-5 py-3 text-sm font-bold uppercase tracking-wider text-ink-light transition-colors hover:border-volt hover:text-volt"
                      >
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                        <span>Reservar no App</span>
                      </a>
                    </div>
                  </div>

                  {/* Right: Official timetable blocks */}
                  <div className="flex flex-col justify-between gap-5 border-t border-ink-light/12 pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-light-muted">
                        Grade oficial de {mod.nome}
                      </p>

                      <div className="mt-4 flex flex-col divide-y divide-ink-light/10">
                        {mod.grade.map((bloco, bIdx) => (
                          <motion.div
                            key={bloco.dias}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.25,
                              delay: bIdx * 0.05,
                              ease: EASE_EXPO,
                            }}
                            className="flex flex-col gap-2.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <span className="font-display text-xl font-bold uppercase tracking-wide text-ink-light sm:text-2xl">
                              {bloco.dias}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {bloco.horarios.map((hora) => (
                                <span
                                  key={hora}
                                  className="tabular-nums inline-flex min-w-[3.85rem] items-center justify-center rounded-md border border-volt/35 bg-petrol-950 px-3 py-1.5 font-display text-xl font-bold text-volt sm:min-w-[4.25rem] sm:px-3.5 sm:py-2 sm:text-2xl"
                                >
                                  {hora}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg bg-petrol-950/75 px-4 py-3 text-xs text-ink-light-muted sm:text-sm">
                      <span>
                        Dúvidas sobre nível da turma ou reserva de vaga?
                      </span>
                      <a
                        href={duvidasGradeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-volt hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Falar no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
