import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ACADEMIA, buildWhatsAppUrl } from '@/data/academia';
import { AthenasMark } from './AthenasMark';

export function SiteFooter() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Academia Athenas Gym e gostaria de mais informações.'
  );

  return (
    <footer className="border-t border-ink-light/10 bg-petrol-950 py-12 text-ink-light sm:py-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 pb-8 sm:gap-10 sm:pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <AthenasMark size="footer" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-volt">
              {ACADEMIA.tagline}
            </p>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-ink-light-muted">
              {ACADEMIA.logradouro}, {ACADEMIA.complemento} ({ACADEMIA.referencia}
              ), {ACADEMIA.cidade}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-light">
                Navegação
              </p>
              <ul className="mt-3.5 flex flex-col gap-2 text-sm text-ink-light-muted">
                <li>
                  <a
                    href="#estrutura"
                    className="inline-flex min-h-[44px] items-center hover:text-volt"
                  >
                    Estrutura (+1.400 m²)
                  </a>
                </li>
                <li>
                  <a
                    href="#coletivas"
                    className="inline-flex min-h-[44px] items-center hover:text-volt"
                  >
                    Grade de Coletivas
                  </a>
                </li>
                <li>
                  <a
                    href="#planos"
                    className="inline-flex min-h-[44px] items-center hover:text-volt"
                  >
                    Planos e Diária
                  </a>
                </li>
                <li>
                  <a
                    href="#app"
                    className="inline-flex min-h-[44px] items-center hover:text-volt"
                  >
                    App Oficial
                  </a>
                </li>
                <li>
                  <a
                    href="#localizacao"
                    className="inline-flex min-h-[44px] items-center hover:text-volt"
                  >
                    Onde Estamos
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-light">
                Canais Oficiais
              </p>
              <ul className="mt-3.5 flex flex-col gap-2 text-sm text-ink-light-muted">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-volt hover:underline"
                  >
                    <span>WhatsApp {ACADEMIA.telefoneFormatado}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={ACADEMIA.redes.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 hover:text-volt"
                  >
                    <span>Instagram {ACADEMIA.redes.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={ACADEMIA.redes.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 hover:text-volt"
                  >
                    <span>Facebook Athenas Gym</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={ACADEMIA.redes.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 hover:text-volt"
                  >
                    <span>YouTube @AthenasGymCT</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-ink-light/10 pt-5 text-xs text-ink-light-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {ACADEMIA.nomeCompleto}.{' '}
            {ACADEMIA.logradouro}, Centro, {ACADEMIA.cidade}.
          </p>
          <p>CEP {ACADEMIA.cep}</p>
        </div>
      </div>
    </footer>
  );
}
