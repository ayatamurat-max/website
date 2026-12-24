'use client';

import { useEffect, useRef } from 'react';
import type { CrystalStrings } from '@/content/tools/crystal/types';
import { mountGame } from './game';
import { Link } from '@/i18n/navigation';
import styles from './crystal.module.css';

export default function Crystal({ t, article }: { t: CrystalStrings; article?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => (box.current ? mountGame(box.current, t, styles) : undefined), [t]);
  return (
    <>
      <div ref={box} style={{ minHeight: 480, scrollMarginTop: 92 }} />
      <div className={styles.story}>
        {t.story.map((x) => (
          <section key={x.title}><h2>{x.title}</h2><p>{x.text}</p></section>
        ))}
        {article && <p><Link href={article} className={styles.article}>{t.article}</Link></p>}
        <p className={styles.note}><strong>{t.note.title}</strong>{t.note.text}</p>
        <p className={styles.urgent}><strong>{t.urgent.title}</strong>{t.urgent.text}</p>
      </div>
    </>
  );
}
