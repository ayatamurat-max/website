import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/inter";
import "../globals.css";

import { SITE_URL } from "@/i18n/metadata";

// Sayfa başlık ve açıklamaları her sayfada dile göre üretilir (src/i18n/metadata.ts)
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Google Search Console doğrulaması (https://www.muratayata.com/ mülkü). Kaldırmayın.
  verification: { google: 'Qt15Q0VvfhRubK7ZuzAr_mT_EC9a-PVDksVmoaClmJs' },
};

import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import MobileQuickActions from '../components/MobileQuickActions';
import MetaPixel from '../components/MetaPixel';
import GoogleAnalytics from '../components/GoogleAnalytics';
import CookieConsent from '../components/CookieConsent';
import JsonLd from '../components/JsonLd';
import { physicianJsonLd } from '@/lib/schema';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/config';

// Sayfalar önceden hazırlanır ve saatte bir yenilenir; ileri tarihli blog yazıları böylece günü gelince açılır.
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <JsonLd data={physicianJsonLd(locale)} />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileQuickActions />
          <CookieConsent />
          <MetaPixel />
          <GoogleAnalytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
