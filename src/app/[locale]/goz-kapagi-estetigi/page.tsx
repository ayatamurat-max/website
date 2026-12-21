import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { buildMetadata } from '@/i18n/metadata';
import ProcedurePage, { type ProcedureConfig } from '../../components/ProcedurePage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'blepharoplasty', '/goz-kapagi-estetigi');
}

const config: ProcedureConfig = {
  key: 'blepharoplasty',
  path: '/goz-kapagi-estetigi',
  icon: 'eyelid',
  related: [
    { key: 'rhinoplasty', icon: 'rhinoplasty', href: '/rinoplasti' },
    { key: 'botox', icon: 'medical', href: '/botoks' },
    { key: 'rejuvenation', icon: 'rejuvenation', href: '/ameliyatsiz-yuz-genclestirme' },
  ],
  consent: ['blefaroplasti'],
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return <ProcedurePage config={config} />;
}
