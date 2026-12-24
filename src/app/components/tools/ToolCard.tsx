import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { toolStrings } from '@/content/tools';
import { GAMES, toolAllowed, type ToolSlug } from '@/content/tools/types';
import styles from './tools.module.css';

/** Yazı ve işlem sayfalarında bir araca götüren kart */
export default function ToolCard({ slug }: { slug: ToolSlug }) {
  const locale = useLocale();
  if (!toolAllowed(slug, locale)) return null;
  const t = toolStrings(locale);
  return (
    <Link href={`/araclar/${slug}`} className={styles.card}>
      <span className={styles.cardTag}>{GAMES.includes(slug) ? t.gameTag : t.tag}</span>
      <span className={styles.cardTitle}>{t.info[slug].title}</span>
      <span className={styles.cardDesc}>{t.info[slug].desc}</span>
      <span className={styles.cardOpen}>{t.open}</span>
    </Link>
  );
}
