import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { postsFor } from '@/content/blog';
import { toolMetadata } from '@/content/tools/metadata';
import { toolStrings } from '@/content/tools';
import { TOOL_SLUGS, toolAllowed, type ToolSlug } from '@/content/tools/types';
import tr from '@/content/tools/tr';
import Assessment from '../../../components/tools/Assessment';
import Planner from '../../../components/tools/Planner';
import Calendar from '../../../components/tools/Calendar';
import Breath from '../../../components/tools/Breath';
import Checklist from '../../../components/tools/Checklist';
import Anatomy from '../../../components/tools/Anatomy';
import styles from '../../../components/tools/tools.module.css';

type Params = { params: Promise<{ locale: string; tool: string }> };

const valid = (tool: string, locale: string): tool is ToolSlug =>
  (TOOL_SLUGS as readonly string[]).includes(tool) && toolAllowed(tool, locale);

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return TOOL_SLUGS.filter((s) => toolAllowed(s, params.locale)).map((tool) => ({ tool }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, tool } = await params;
  return valid(tool, locale) ? toolMetadata(locale, tool) : {};
}

export default async function ToolPage({ params }: Params) {
  const { locale, tool } = await params;
  setRequestLocale(locale);
  if (!valid(tool, locale)) notFound();
  const t = toolStrings(locale);

  return (
    <>
      <section className={styles.head}>
        <div className="container">
          <Link href="/araclar" className={styles.back}>{t.back}</Link>
          <h1>{t.info[tool].title}</h1>
          <p>{t.info[tool].desc}</p>
        </div>
      </section>
      <div className={`container ${styles.body}`}>
        {tool === 'on-degerlendirme' && <Assessment t={t.assessment} tr={tr.assessment} locale={locale} />}
        {tool === 'seyahat-planlayici' && t.planner && <Planner t={t.planner} locale={locale} />}
        {tool === 'iyilesme-takvimi' && <Calendar t={t.calendar} locale={locale} />}
        {tool === 'nefes-testi' && <Breath t={t.breath} links={['/septoplasti', ...postsFor(locale).map((p) => `/blog/${p.slug}`)]} />}
        {tool === 'cerrah-kontrol-listesi' && t.checklist && <Checklist t={t.checklist} />}
        {tool === 'burun-anatomisi' && <Anatomy t={t.anatomy} />}
        <p className={styles.disclaimer}>{t.disclaimer}</p>
      </div>
    </>
  );
}
