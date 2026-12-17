import type { Metadata } from 'next';
import { Geist, Geist_Mono, Kanit } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { SmoothScrollProvider } from '@/components/common/SmoothScrollProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ClientOverlays } from '@/components/common/ClientOverlays';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const kanitDisplay = Kanit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-kanit',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://parthparthu.github.io/me';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH
  ? process.env.NEXT_PUBLIC_BASE_PATH.endsWith('/')
    ? process.env.NEXT_PUBLIC_BASE_PATH.slice(0, -1)
    : process.env.NEXT_PUBLIC_BASE_PATH
  : '';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Pradyumna | Software & Web Developer',
    template: '%s | Pradyumna',
  },
  description:
    'First-year B.Tech CSE (AI/ML) student at GL Bajaj ITM building offline-first PWAs, financial data pipelines, and interactive web systems. World Memory Championship Bronze Medalist (2023).',
  applicationName: 'Pradyumna Portfolio',
  generator: 'Next.js',
  keywords: [
    'Pradyumna',
    'developer',
    'portfolio',
    'full-stack',
    'React',
    'Next.js',
    'TypeScript',
    'AI',
    'ML',
    'FastAPI',
    'Python',
    'World Memory Championship',
    'GL Bajaj ITM',
    'internship',
  ],
  authors: [{ name: 'Pradyumna', url: 'https://github.com/Parthparthu' }],
  creator: 'Pradyumna',
  publisher: 'Pradyumna',
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/favicon.ico`, sizes: 'any' },
      { url: `${basePath}/icon-192.png`, type: 'image/png', sizes: '192x192' },
      { url: `${basePath}/icon-512.png`, type: 'image/png', sizes: '512x512' },
    ],
    shortcut: [`${basePath}/favicon.ico`],
    apple: [{ url: `${basePath}/apple-touch-icon.png`, sizes: '180x180' }],
  },
  manifest: `${basePath}/manifest.webmanifest`,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    title: 'Pradyumna | Software & Web Developer',
    description:
      'First-year B.Tech CSE (AI/ML) student at GL Bajaj ITM building offline-first PWAs, financial data pipelines, and interactive web systems.',
    siteName: 'Pradyumna Portfolio',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Pradyumna | Software and Web Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pradyumna | Software & Web Developer',
    description:
      'First-year B.Tech CSE (AI/ML) student at GL Bajaj ITM. Software and web developer. World Memory Championship Bronze Medalist (2023).',
    creator: '@Parthparthu',
    images: [`${siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Pradyumna',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${kanitDisplay.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': `${siteUrl}/#person`,
                  name: 'Pradyumna',
                  url: siteUrl,
                  image: `${siteUrl}/icon-512.png`,
                  sameAs: [
                    'https://github.com/Parthparthu',
                    'https://www.linkedin.com/in/pradyumna05',
                    'https://www.instagram.com/pradyumna_in_/',
                  ],
                  jobTitle: 'Software Developer',
                  email: 'pradyumna05@outlook.in',
                  alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: 'GL Bajaj Institute of Technology & Management',
                  },
                  award: 'World Memory Championship 2023 Bronze Medal (Amateur Category)',
                },
                {
                  '@type': 'WebSite',
                  '@id': `${siteUrl}/#website`,
                  url: siteUrl,
                  name: 'Pradyumna Portfolio',
                  publisher: { '@id': `${siteUrl}/#person` },
                },
              ],
            }),
          }}
        />
        <meta name="theme-color" content="#08090B" />
        <meta name="color-scheme" content="dark light" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(!t){var s=localStorage.getItem('portfolio-scene-store');if(s){t=JSON.parse(s)?.state?.theme;}}if(t!=='light'&&t!=='dark'){t='dark';}document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;}catch(e){}})()`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="studio-grain" aria-hidden="true" />
          <SmoothScrollProvider>
            <a href="#main-content" className="skip-link">
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1 relative w-full max-w-full overflow-x-clip">
              {children}
            </main>
            <Footer />
            <ClientOverlays />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
