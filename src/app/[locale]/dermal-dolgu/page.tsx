import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { buildMetadata } from '@/i18n/metadata';
import ProcedurePage, { type ProcedureConfig } from '../../components/ProcedurePage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'filler', '/dermal-dolgu');
}

const config: ProcedureConfig = {
  key: 'filler',
  path: '/dermal-dolgu',
  icon: 'filler',
  related: [
    { key: 'botox', icon: 'medical', href: '/botoks' },
    { key: 'rejuvenation', icon: 'rejuvenation', href: '/ameliyatsiz-yuz-genclestirme' },
    { key: 'rhinoplasty', icon: 'rhinoplasty', href: '/rinoplasti' },
  ],
  consent: ['dolgu'],
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return <ProcedurePage config={config} />;
}
