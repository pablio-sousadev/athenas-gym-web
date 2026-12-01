'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ACADEMIA, HORARIOS_FUNCIONAMENTO, buildWhatsAppUrl } from '@/data/academia';

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export function LocalizacaoFaq() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a recepção da Academia Athenas Gym (Av. Conceição, 1214).'
  );

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="scroll-mt-20 bg-mineral-50 py-14 text-ink sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Verified Address, Attendance & Hours */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="lg:col-span-6"
          >
            <h2
              id="localizacao-heading"
              className="font-display text-[clamp(2.35rem,5vw,4rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.01em] text-petrol-950"
            >
              No coração do Centro. Fácil de chegar.
            </h2>

            <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base">
              Região central de Santo Antônio do Descoberto, com estacionamento
              exclusivo para alunos e horários flexíveis todos os dias.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 border-y border-petrol-950/12 py-5 sm:mt-8 sm:grid-cols-2 sm:py-6">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-petrol-800">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Endereço oficial
                </p>
                <address className="mt-2 not-italic text-sm font-medium leading-relaxed text-petrol-950">
                  <strong className="font-extrabold">
                    {ACADEMIA.logradouro}
                  </strong>
                  <br />
                  {ACADEMIA.complemento}
                  <br />
                  {ACADEMIA.referencia}
                  <br />
                  {ACADEMIA.cidade} • CEP {ACADEMIA.cep}
                </address>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-petrol-800">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Atendimento
                </p>
                <div className="mt-2 flex flex-col items-start gap-2 text-sm">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center tabular-nums font-bold text-petrol-950 underline decoration-volt decoration-2 underline-offset-4 hover:text-petrol-700"
                  >
                    WhatsApp: {ACADEMIA.telefoneFormatado}
                  </a>
                  <a
                    href={`tel:+${ACADEMIA.whatsappNumero}`}
                    className="inline-flex min-h-[44px] items-center tabular-nums text-ink-muted hover:text-petrol-950"
                  >
                    Ligar para a recepção
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-petrol-800">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Horários de funcionamento
              </p>
              <dl className="mt-2.5 grid grid-cols-3 gap-2 sm:block sm:divide-y sm:divide-petrol-950/10">
                {HORARIOS_FUNCIONAMENTO.map((item) => (
                  <div
                    key={item.dias}
                    className="rounded-md border border-petrol-950/10 bg-mineral-100 p-2.5 sm:flex sm:items-center sm:justify-between sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-2.5"
                  >
                    <dt className="text-[11px] font-semibold text-petrol-950 sm:text-sm">
                      <span className="sm:hidden">{item.diasCurto}</span>
                      <span className="hidden sm:inline">{item.dias}</span>
                    </dt>
                    <dd className="tabular-nums mt-0.5 text-xs font-extrabold text-petrol-800 sm:mt-0 sm:text-sm">
                      {item.horario}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Right: Interactive Map + Direct Route & WhatsApp Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_EXPO }}
            className="lg:col-span-6"
          >
            <div className="rounded-xl border border-petrol-950/12 bg-mineral-100 p-3 sm:p-4">
              <div className="overflow-hidden rounded-lg border border-petrol-950/15 bg-mineral-50">
                <iframe
                  title="Mapa da Academia Athenas Gym na Avenida Conceição, 1214, Centro, Santo Antônio do Descoberto, GO"
                  src={ACADEMIA.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[230px] w-full border-0 sm:h-[300px] lg:h-[340px]"
                />
              </div>

              <div className="mt-3 flex flex-col gap-2.5 sm:mt-4 sm:flex-row sm:gap-3">
                <motion.a
                  whileTap={{ scale: 0.985 }}
                  href={ACADEMIA.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-petrol-950 px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-ink-light transition-colors hover:bg-petrol-800"
                >
                  <span>Traçar rota no Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  whileTap={{ scale: 0.985 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md border border-petrol-950/20 bg-mineral-50 px-5 py-3 text-sm font-bold uppercase tracking-wider text-petrol-950 transition-colors hover:border-petrol-950 hover:bg-petrol-950/5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chamar no WhatsApp</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
