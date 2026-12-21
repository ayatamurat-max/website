import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { buildMetadata } from '@/i18n/metadata';
import ProcedurePage, { type ProcedureConfig } from '../../components/ProcedurePage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'botox', '/botoks');
}

const config: ProcedureConfig = {
  key: 'botox',
  path: '/botoks',
  icon: 'medical',
  related: [
    { key: 'filler', icon: 'filler', href: '/dermal-dolgu' },
    { key: 'meso', icon: 'meso', href: '/mezoterapi-prp' },
    { key: 'rejuvenation', icon: 'rejuvenation', href: '/ameliyatsiz-yuz-genclestirme' },
  ],
  consent: ['botoks'],
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return <ProcedurePage config={config} />;
}
