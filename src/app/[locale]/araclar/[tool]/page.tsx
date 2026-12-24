import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { postsFor } from '@/content/blog';
import { toolMetadata } from '@/content/tools/metadata';
import { toolStrings } from '@/content/tools';
import { TOOL_SLUGS, toolAllowed, type ToolSlug } from '@/content/tools/types';
import tr from '@/content/tools/tr';
import { checkStrings } from '@/content/tools/checks';
import { EAR_RULES, SNORE_RULES, SOURCES } from '@/content/tools/checks/types';
import Assessment from '../../../components/tools/Assessment';
import Planner from '../../../components/tools/Planner';
import Calendar from '../../../components/tools/Calendar';
import Breath from '../../../components/tools/Breath';
import Checklist from '../../../components/tools/Checklist';
import Anatomy from '../../../components/tools/Anatomy';
import Quiz from '../../../components/tools/Quiz';
import Postop from '../../../components/tools/Postop';
import Crystal from '../../../components/tools/crystal/Crystal';
import { crystalStrings } from '@/content/tools/crystal';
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
  const c = checkStrings(locale);
  // İleri tarihli yazıya kırık bağlantı verilmesin
  const links = ['/septoplasti', '/araclar/nefes-testi', ...postsFor(locale).map((p) => `/blog/${p.slug}`)];
  const sources = SOURCES[tool];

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
        {tool === 'nefes-testi' && <Breath t={t.breath} links={links} />}
        {tool === 'cerrah-kontrol-listesi' && t.checklist && <Checklist t={t.checklist} />}
        {tool === 'burun-anatomisi' && <Anatomy t={t.anatomy} />}
        {tool === 'kulak-testi' && <Quiz t={c.ear} common={c} rules={EAR_RULES} links={links} />}
        {tool === 'horlama-testi' && <Quiz t={c.snore} common={c} rules={SNORE_RULES} links={links} />}
        {tool === 'ameliyat-sonrasi' && <Postop common={c} locale={locale} email={t.assessment.email} />}
        {tool === 'kristal-oyunu' && <Crystal t={crystalStrings(locale)} article={links.find((x) => x === '/blog/what-is-vertigo-bppv-ear-crystals')} />}
        {sources && (
          <div className={styles.sources}>
            {c.sources}
            <ul>{sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul>
          </div>
        )}
        <p className={styles.disclaimer}>{t.disclaimer}</p>
      </div>
    </>
  );
}
