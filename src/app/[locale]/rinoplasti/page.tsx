import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { useLocale, useTranslations } from 'next-intl';
import { buildMetadata } from '@/i18n/metadata';
import { primaryContact } from '@/lib/contact';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/schema';
import JsonLd from '../../components/JsonLd';
import ProcedureIcon from '../../components/ProcedureIcon';
import ConsentBand from '../../components/ConsentBand';
import PostCards from '../../components/PostCards';
import ToolCard from '../../components/tools/ToolCard';
import { postsForProcedure } from '@/content/blog';
import ReviewsSection from '../../components/reviews/ReviewsSection';
import styles from './rinoplasti.module.css';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata(locale, 'rhino', '/rinoplasti');
}

export default function Rinoplasti({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const t = useTranslations('Rhinoplasty');
  const tNav = useTranslations('Header');
  const tCommon = useTranslations('ProcedureCommon');
  const locale = useLocale();
  const contact = primaryContact(locale, t('waMessage'));

  // Ameliyat sayısı yalnızca yabancı dillerde gösterilir (Türkçe tanıtım mevzuatı gereği gizli)
  const stats = [
    { value: '15+', label: t('stat1Label') },
    ...(locale === 'tr' ? [] : [{ value: t('stat2Value'), label: t('stat2Label') }]),
    { value: '7', label: t('stat3Label') },
  ];
  const approach = [1, 2, 3].map((n) => ({ title: t(`a${n}Title`), desc: t(`a${n}Desc`) }));
  const techniques = [1, 2, 3].map((n) => ({ title: t(`t${n}Title`), desc: t(`t${n}Desc`) }));
  const journey = [1, 2, 3, 4, 5, 6].map((n) => ({ title: t(`j${n}Title`), desc: t(`j${n}Desc`) }));
  const info = [1, 2, 3, 4].map((n) => ({ title: t(`i${n}Title`), desc: t(`i${n}Desc`) }));
  const faq = [1, 2, 3, 4, 5, 6].map((n) => ({ q: t(`f${n}Q`), a: t(`f${n}A`) }));

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: tNav('home'), path: '/' },
          { name: tNav('rhinoplasty'), path: '/rinoplasti' },
        ])}
      />
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <span className="section-tag">{t('tag')}</span>
            <h1 className={styles.heroTitle}>{t('title')}</h1>
            <p className={styles.heroIntro}>{t('intro')}</p>
            <div className={styles.heroActions}>
              <a {...contact} className="btn btn-primary">
                {t('ctaPrimary')}
              </a>
              <a href="#journey" className={`btn ${styles.btnGhost}`}>
                {t('ctaSecondary')}
              </a>
            </div>
          </div>
          <div className={styles.heroArt} aria-hidden="true">
            <div className={styles.heroRing}>
              <ProcedureIcon name="rhinoplasty" size={150} strokeWidth={0.6} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.statsBand}>
        <div className={`container ${styles.stats}`}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag">{t('approachTag')}</span>
            <h2>{t('approachTitle')}</h2>
          </div>
          <div className={styles.grid3}>
            {approach.map((a, i) => (
              <article key={a.title} className={styles.card}>
                <span className={styles.cardIndex}>0{i + 1}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Techniques */}
      <section className={`${styles.section} ${styles.dark}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag">{t('techTag')}</span>
            <h2>{t('techTitle')}</h2>
            <p className={styles.sectionDesc}>{t('techDesc')}</p>
          </div>
          <div className={styles.grid3}>
            {techniques.map((tech) => (
              <article key={tech.title} className={styles.techCard}>
                <h3>{tech.title}</h3>
                <p>{tech.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag">{t('journeyTag')}</span>
            <h2>{t('journeyTitle')}</h2>
          </div>
          <ol className={styles.timeline}>
            {journey.map((j, i) => (
              <li key={j.title} className={styles.step}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div>
                  <h3>{j.title}</h3>
                  <p>{j.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Practical info */}
      <section className={`${styles.section} ${styles.soft}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="section-tag">{t('infoTag')}</span>
            <h2>{t('infoTitle')}</h2>
          </div>
          <div className={styles.grid4}>
            {info.map((item) => (
              <article key={item.title} className={styles.infoCard}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className={`container ${styles.faqWrap}`}>
          <div className={styles.sectionHead}>
            <span className="section-tag">{t('faqTag')}</span>
            <h2>{t('faqTitle')}</h2>
          </div>
          <div className={styles.faq}>
            {faq.map((f) => (
              <details key={f.q} className={styles.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Hasta yorumları — yalnızca yabancı dillerde */}
      <ReviewsSection tag="rhinoplasty" soft />

      {/* Rinoplasti yazıları ve araçlar */}
      <PostCards title={tCommon('postsTitle')} posts={postsForProcedure('/rinoplasti', locale, 9)} />
      <div className="container">
        <ToolCard slug="on-degerlendirme" />
        <ToolCard slug="iyilesme-takvimi" />
      </div>

      {/* Final CTA */}
      <ConsentBand slugs={['rinoplasti']} />

      <section className={styles.finalCta}>
        <div className={`container ${styles.finalInner}`}>
          <h2>{t('finalTitle')}</h2>
          <p>{t('finalDesc')}</p>
          <a {...contact} className="btn btn-primary">
            {t('ctaPrimary')}
          </a>
        </div>
      </section>
    </>
  );
}
