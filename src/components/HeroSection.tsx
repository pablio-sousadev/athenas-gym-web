'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import {
  ACADEMIA,
  HORARIOS_FUNCIONAMENTO,
  buildWhatsAppUrl,
} from '@/data/academia';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle architectural parallax depth on the real studio photograph
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const experimentalUrl = buildWhatsAppUrl(
    'Olá! Quero agendar uma aula experimental na Academia Athenas Gym (Av. Conceição, 1214).'
  );

  return (
    <section
      ref={sectionRef}
      id="topo"
      className="relative scroll-mt-20 overflow-x-clip bg-petrol-950 text-ink-light"
    >
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Editorial statement + WhatsApp action */}
          <div className="flex flex-col lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-ink-light/15 bg-petrol-900 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-light-muted sm:mb-6"
            >
              <MapPin className="h-3.5 w-3.5 text-volt" aria-hidden="true" />
              <span>
                {ACADEMIA.logradouro} • Centro, {ACADEMIA.cidade}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXPO }}
              className="font-display text-[clamp(2.9rem,7.2vw,5.85rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-ink-light"
            >
              Mais de <span className="text-volt">1.400 m²</span> para treinar
              no seu ritmo.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXPO }}
              className="mt-4 max-w-[56ch] text-[0.95rem] leading-relaxed text-ink-light-muted sm:mt-6 sm:text-lg"
            >
              Musculação completa com linha articulada Sparda, zona cardio
              panorâmica, sala exclusiva de Spinning, Funcional, Dança e Yoga no
              coração da cidade, com climatização e estacionamento exclusivo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EXPO }}
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center"
            >
              <motion.a
                whileTap={{ scale: 0.985 }}
                href={experimentalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-volt px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-volt-ink transition-transform duration-150 hover:-translate-y-0.5 hover:bg-volt-hover sm:min-h-[52px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Agendar aula experimental</span>
              </motion.a>
              <motion.a
                whileTap={{ scale: 0.985 }}
                href="#planos"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-ink-light/25 bg-petrol-900/60 px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink-light transition-colors hover:border-volt hover:text-volt sm:min-h-[52px]"
              >
                <span>Planos a partir de R$ 109,90</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>

            {/* Compact 3-column horizontal Operating Hours strip on mobile + desktop */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_EXPO }}
              className="mt-7 border-t border-ink-light/15 pt-5 sm:mt-10 sm:pt-6"
            >
              <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-volt">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Horário de funcionamento</span>
              </div>
              <dl className="grid grid-cols-3 gap-2 sm:gap-4">
                {HORARIOS_FUNCIONAMENTO.map((item) => (
                  <div
                    key={item.dias}
                    className="rounded-md border border-ink-light/10 bg-petrol-900/75 px-2.5 py-2.5 sm:px-4 sm:py-3"
                  >
                    <dt className="truncate text-[0.65rem] font-semibold uppercase tracking-wider text-ink-light-muted sm:text-xs">
                      <span className="sm:hidden">{item.diasCurto}</span>
                      <span className="hidden sm:inline">{item.dias}</span>
                    </dt>
                    <dd className="tabular-nums mt-0.5 font-display text-lg font-bold leading-tight tracking-wide text-ink-light sm:mt-1 sm:text-2xl">
                      {item.horario}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Right column: Framed real photograph (compact aspect on mobile, 4:5 on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_EXPO }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-xl border border-ink-light/15 bg-petrol-900">
              <motion.div
                style={{ y: photoY, scale: photoScale }}
                className="will-change-transform"
              >
                <picture>
                  <source
                    srcSet="/images/hero-spinning.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/hero-spinning.jpg"
                    alt="Sala exclusiva de Spinning da Academia Athenas Gym com bikes profissionais e letreiro Athenas na parede"
                    width={1200}
                    height={1600}
                    fetchPriority="high"
                    decoding="sync"
                    className="aspect-[5/4] w-full object-cover object-center sm:aspect-[4/3] lg:aspect-[4/5]"
                  />
                </picture>
              </motion.div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-lg border border-ink-light/15 bg-petrol-950/95 px-3.5 py-2.5 sm:bottom-4 sm:left-4 sm:right-4 sm:px-4 sm:py-3">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-volt sm:text-[0.7rem]">
                    {ACADEMIA.tagline}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-ink-light sm:text-sm">
                    App oficial na App Store e Google Play
                  </p>
                </div>
                <a
                  href="#app"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-volt px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-volt-ink transition-colors hover:bg-volt-hover"
                >
                  Baixar
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
