'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';
import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { EstruturaShowcase } from '@/components/EstruturaShowcase';
import { ColetivasSchedule } from '@/components/ColetivasSchedule';
import { PlanosSection } from '@/components/PlanosSection';
import { AppShowcase } from '@/components/AppShowcase';
import { LocalizacaoFaq } from '@/components/LocalizacaoFaq';
import { SiteFooter } from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-petrol-950 text-ink-light">
        <SiteHeader />
        <main id="conteudo-principal">
          <HeroSection />
          <EstruturaShowcase />
          <ColetivasSchedule />
          <PlanosSection />
          <AppShowcase />
          <LocalizacaoFaq />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
