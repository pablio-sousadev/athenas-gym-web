import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Manrope } from 'next/font/google';
import { ACADEMIA } from '@/data/academia';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#061F27',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://athenasgym.com.br'),
  title: 'Academia Athenas Gym | +1.400 m² no Centro de Santo Antônio do Descoberto, GO',
  description:
    'Academia Athenas Gym na Avenida Conceição, 1214, Quadra 62, Centro (Rua da Polyelle), Santo Antônio do Descoberto, GO. Mais de 1.400 m² climatizados, musculação Sparda, Spinning, Funcional, Dança, Yoga, estacionamento exclusivo e horário das 05h às 00h.',
  keywords: [
    'Academia Athenas Gym',
    'academia em Santo Antônio do Descoberto',
    'academia Avenida Conceição Santo Antônio do Descoberto',
    'musculação Santo Antônio do Descoberto',
    'spinning Santo Antônio do Descoberto',
    'academia Centro Quadra 62',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Academia Athenas Gym | +1.400 m² em Santo Antônio do Descoberto, GO',
    description:
      'Avenida Conceição, 1214, Centro (Rua da Polyelle). Estrutura completa climatizada, musculação, aulas coletivas, estacionamento exclusivo e funcionamento das 05h às 00h.',
    siteName: ACADEMIA.nomeCompleto,
    images: [
      {
        url: '/images/hero-spinning.jpg',
        width: 1200,
        height: 1600,
        alt: 'Sala exclusiva de Spinning na Academia Athenas Gym',
      },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ExerciseGym',
  name: ACADEMIA.nomeCompleto,
  description:
    'Academia completa com mais de 1.400 m² no Centro de Santo Antônio do Descoberto, GO. Musculação, zona cardio, aulas coletivas, estacionamento exclusivo e ambiente climatizado.',
  telephone: '+55-61-3774-7744',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avenida Conceição, 1214, Quadra 62, Número 06, Centro',
    addressLocality: 'Santo Antônio do Descoberto',
    addressRegion: 'GO',
    postalCode: '72900-354',
    addressCountry: 'BR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '05:00',
      closes: '23:59',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '16:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '09:00',
      closes: '13:00',
    },
  ],
  sameAs: [
    ACADEMIA.redes.instagram,
    ACADEMIA.redes.facebook,
    ACADEMIA.redes.youtube,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${manrope.variable}`}
    >
      <body className="font-sans antialiased selection:bg-volt selection:text-volt-ink">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-volt focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-volt-ink"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
