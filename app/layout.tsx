import type { Metadata, Viewport } from 'next';
import { montserrat, raleway, jetbrainsMono } from './fonts';
import './globals.css';
import './_components/site/site.css';
import { SiteHeader } from './_components/site/SiteHeader';
import { SiteFooter } from './_components/site/SiteFooter';
import { WebAnalytics } from './_components/WebAnalytics';
import { PostHogProvider } from './_components/PostHogProvider';

export const viewport: Viewport = {
  themeColor: '#faf9f5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.madezmedia.com'),
  title: {
    default: 'madezmedia — A studio that ships AI-native media systems.',
    template: '%s — madezmedia',
  },
  description:
    'We build AI-native media systems for companies whose audiences live online. Custom platforms, autonomous characters, sonic identities, and protocol-grade infrastructure.',
  keywords: [
    'AI-native media',
    'multi-agent systems',
    'autonomous characters',
    'AI infrastructure',
    'ACMI protocol',
    'agent memory',
    'sonic branding',
    'Mad EZ Media',
  ],
  authors: [{ name: 'Michael Shaw', url: 'https://www.madezmedia.com' }],
  creator: 'Mad EZ Media & Technology Partners',
  publisher: 'Mad EZ Media & Technology Partners',
  icons: {
    icon: '/brand/logo-splatter.png',
    apple: '/brand/logo-splatter.png',
  },
  openGraph: {
    title: 'madezmedia — A studio that ships AI-native media systems.',
    description:
      'We build AI-native media systems for companies whose audiences live online.',
    url: 'https://www.madezmedia.com',
    siteName: 'madezmedia',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/og-default.jpg',
      width: 1200,
      height: 630,
      alt: 'madezmedia — AI-native media systems',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'madezmedia — A studio that ships AI-native media systems.',
    description:
      'We build AI-native media systems for companies whose audiences live online.',
    site: '@madezmedia',
    images: ['/og-default.jpg'],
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
      className={`${montserrat.variable} ${raleway.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <PostHogProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </PostHogProvider>
        <WebAnalytics />
      </body>
    </html>
  );
}
