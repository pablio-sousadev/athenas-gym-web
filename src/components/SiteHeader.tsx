'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/academia';
import { AthenasMark } from './AthenasMark';

const NAV_LINKS = [
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#coletivas', label: 'Coletivas' },
  { href: '#planos', label: 'Planos' },
  { href: '#app', label: 'App' },
  { href: '#localizacao', label: 'Onde Estamos' },
];

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isWide, setIsWide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Feature-detect native Popover API before loading polyfill
    if (
      typeof window !== 'undefined' &&
      !Object.hasOwn(HTMLElement.prototype, 'popover')
    ) {
      import('@oddbird/popover-polyfill');
    }
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let lastCollapsedWidth = 0;

    const measure = () => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains('is-wide');

      if (
        !currentlyWide &&
        currentWidth <= lastCollapsedWidth &&
        lastCollapsedWidth > 0
      ) {
        return;
      }

      const wasOpen = !currentlyWide && menu.matches(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline =
        inner.scrollWidth <= inner.clientWidth + 2 && currentWidth >= 1024;

      if (fitsInline) {
        setIsWide(true);
        setMenuOpen(false);
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        setIsWide(false);
        lastCollapsedWidth = currentWidth;
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === 'open');
    };

    menu.addEventListener('toggle', handleToggle);

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(header);
    observer.observe(menu);

    measure();

    return () => {
      observer.disconnect();
      menu.removeEventListener('toggle', handleToggle);
    };
  }, []);

  const closePopoverOnNav = () => {
    const menu = menuRef.current;
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
  };

  const whatsappVisitaUrl = buildWhatsAppUrl(
    'Olá! Vi o site da Academia Athenas Gym e gostaria de agendar uma visita na unidade.'
  );

  return (
    <header
      ref={headerRef}
      className={`site-header sticky top-0 z-50 border-b border-ink-light/10 bg-petrol-950/95 backdrop-blur-md ${
        isWide ? 'is-wide' : ''
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-volt"
      />

      <div
        ref={innerRef}
        className="mx-auto flex h-[4.25rem] max-w-[1320px] items-center justify-between gap-6 px-5 sm:h-[4.5rem] sm:px-8"
      >
        <a
          href="#topo"
          aria-label="Academia Athenas Gym, voltar ao topo"
          className="shrink-0 whitespace-nowrap py-1"
        >
          <AthenasMark size="header" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="flex shrink-0 items-center gap-4"
        >
          <button
            type="button"
            className="menu-button inline-flex min-h-[44px] items-center gap-2 rounded-md border border-ink-light/20 bg-petrol-900 px-3.5 py-2 text-sm font-semibold text-ink-light transition-colors hover:border-volt hover:text-volt"
            aria-controls="athenas-site-menu"
            aria-expanded={menuOpen}
            {...({
              popovertarget: 'athenas-site-menu',
              popovertargetaction: 'toggle',
            } as Record<string, string>)}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="athenas-site-menu"
            className="site-menu-popover flex-col gap-1.5 rounded-lg border border-ink-light/15 bg-petrol-900 p-4 shadow-2xl lg:gap-2"
            {...({ popover: 'auto' } as Record<string, string>)}
          >
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="shrink-0 whitespace-nowrap">
                <a
                  href={item.href}
                  onClick={closePopoverOnNav}
                  className="inline-flex min-h-[44px] w-full items-center rounded px-3 text-sm font-semibold text-ink-light/85 transition-colors hover:text-volt lg:w-auto"
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li className="mt-2 border-t border-ink-light/10 pt-3 lg:ml-3 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
              <a
                href={whatsappVisitaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closePopoverOnNav}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-volt px-4 text-sm font-extrabold text-volt-ink transition-transform duration-150 hover:-translate-y-0.5 hover:bg-volt-hover active:scale-[0.98] lg:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Agendar visita</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
