import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { buildMetadata } from '@/i18n/metadata';
import ProcedurePage, { type ProcedureConfig } from '../../components/ProcedurePage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'temporalLift', '/temporal-lift');
}

const config: ProcedureConfig = {
  key: 'temporalLift',
  path: '/temporal-lift',
  icon: 'eyelid',
  related: [
    { key: 'blepharoplasty', icon: 'eyelid', href: '/goz-kapagi-estetigi' },
    { key: 'botox', icon: 'medical', href: '/botoks' },
    { key: 'rejuvenation', icon: 'rejuvenation', href: '/ameliyatsiz-yuz-genclestirme' },
  ],
  consent: ['temporal-lift'],
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return <ProcedurePage config={config} />;
}
