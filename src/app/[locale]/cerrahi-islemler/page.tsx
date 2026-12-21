import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { Metadata } from 'next';
import { buildMetadata } from '@/i18n/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'surgical', '/cerrahi-islemler');
}

import { useTranslations } from 'next-intl';
import ProcedureIcon from '../../components/ProcedureIcon';
import { Link } from '@/i18n/navigation';

export default function CerrahiIslemler({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const t = useTranslations('Surgical');
  const tProc = useTranslations('Procedures');
  const tRhino = useTranslations('Rhinoplasty');

  const surgeries = [
    { icon: 'rhinoplasty' as const, title: t('surgeries.s1_title'), desc: t('surgeries.s1_desc'), href: '/rinoplasti' },
    { icon: 'septoplasty' as const, title: t('surgeries.s2_title'), desc: t('surgeries.s2_desc'), href: '/septoplasti' },
    { icon: 'otoplasty' as const, title: t('surgeries.s3_title'), desc: t('surgeries.s3_desc'), href: '/kepce-kulak' },
    { icon: 'eyelid' as const, title: t('surgeries.s4_title'), desc: t('surgeries.s4_desc'), href: '/goz-kapagi-estetigi' },
    { icon: 'neck' as const, title: t('surgeries.s5_title'), desc: t('surgeries.s5_desc'), href: '/boyun-gidi-estetigi' },
    { icon: 'rejuvenation' as const, title: tProc('temporalLift.tag'), desc: tProc('temporalLift.whatDesc'), href: '/temporal-lift' }
  ];

  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '80vh' }}>
      <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <span className="section-tag">{t('tag')}</span>
          <h1>{t('title')}</h1>
          <p style={{ color: 'var(--color-text-light)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            {t('desc')}
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(350px, 100%), 1fr))', gap: '2rem' }}>
          {surgeries.map((s, i) => (
            <div key={i} style={{ padding: '2.5rem', backgroundColor: 'var(--color-primary-light)', color: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid rgba(229,169,60,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', marginBottom: '1.25rem' }}>
                <ProcedureIcon name={s.icon} size={44} strokeWidth={1.3} style={{ filter: 'brightness(0) invert(1)' }} />
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem', color: 'var(--color-accent)' }}>{s.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>{s.desc}</p>
              {s.href && (
                <Link href={s.href} style={{ display: 'inline-block', marginTop: '1.25rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                  {tRhino('learnMore')}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
