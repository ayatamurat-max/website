import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { toolMetadata } from '@/content/tools/metadata';
import { toolStrings } from '@/content/tools';
import { GAMES, TOOL_SLUGS } from '@/content/tools/types';
import ToolCard from '../../components/tools/ToolCard';
import styles from '../../components/tools/tools.module.css';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return toolMetadata((await params).locale);
}

export default async function ToolsPage({ params }: Params) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = toolStrings(locale);
  return (
    <>
      <section className={styles.head}>
        <div className="container">
          <span className="section-tag">{t.tag}</span>
          <h1>{t.hubTitle}</h1>
          <p>{t.hubIntro}</p>
        </div>
      </section>
      <div className={`container ${styles.grid}`}>
        {TOOL_SLUGS.filter((s) => !GAMES.includes(s)).map((slug) => <ToolCard key={slug} slug={slug} />)}
      </div>
      <div className={`container ${styles.games}`} id="oyunlar">
        <h2>{t.games}</h2>
        <div className={styles.grid}>
          {TOOL_SLUGS.filter((s) => GAMES.includes(s)).map((slug) => <ToolCard key={slug} slug={slug} />)}
        </div>
      </div>
    </>
  );
}
