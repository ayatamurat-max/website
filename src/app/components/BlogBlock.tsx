import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { getPost, isVisibleIn, type Block } from '@/content/blog';
import { toolAllowed } from '@/content/tools/types';
import styles from '../[locale]/blog/blog.module.css';

const TOKEN = /\[([^\]]+)\]\((\/[^)\s]*)\)|(https?:\/\/[^\s<>]+[^\s<>.,;:!?)])/g;

/** Henüz yayımlanmamış ya da bu dilde olmayan sayfaya bağlantı verilmez; metin düz yazı kalır */
function linkable(href: string, locale: string) {
  const [, section, slug] = href.split('/');
  if (section === 'blog' && slug) {
    const post = getPost(slug);
    return !!post && isVisibleIn(post, locale);
  }
  if (section === 'araclar' && slug) return toolAllowed(slug, locale);
  return true;
}

/** [metin](/adres) → site içi bağlantı, https://... → yeni sekmede açılan kaynak bağlantısı */
export function richText(text: string, locale: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      m[2]
        ? !linkable(m[2], locale) ? m[1] : <Link key={m.index} href={m[2]} className={styles.inlineLink}>{m[1]}</Link>
        : <a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>{m[3]}</a>
    );
    last = m.index + m[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function BlogBlock({ block }: { block: Block }) {
  const locale = useLocale();
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'p':
      return <p>{richText(block.text, locale)}</p>;
    case 'ul':
      return <ul>{block.items.map((item) => <li key={item}>{richText(item, locale)}</li>)}</ul>;
    case 'steps':
      return (
        <ol className={styles.steps}>
          {block.items.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              {richText(s.text, locale)}
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return <aside className={styles.callout}>{richText(block.text, locale)}</aside>;
  }
}
