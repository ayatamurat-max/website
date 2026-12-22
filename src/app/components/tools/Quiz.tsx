'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { match, type ChecksStrings, type QuizStrings, type Rule } from '@/content/tools/checks/types';
import Choice from './Choice';
import styles from './tools.module.css';

/** Kulak ve horlama testi. Puan yok, tanı yok. links: yayında olan bağlantılar */
export default function Quiz({ t, common, rules, links }: { t: QuizStrings; common: ChecksStrings; rules: Rule[]; links: string[] }) {
  const [v, setV] = useState<string[]>([]);
  const found = match(rules, v);
  // Acil sorular önce sorulur ve yanıtları hemen altlarında çıkar; telefonda sayfa sonunda gözden kaçmasın.
  const urgentIds = rules.filter((r) => r.level === 'now').flatMap((r) => r.any);
  const urgent = found[0]?.level === 'now';
  const result = (
    <div className={styles.result}>
      <h2>{common.result}</h2>
      {found.length === 0 && <p>{t.none}</p>}
      {found.map((r) => (
        <div key={r.id} className={r.level === 'now' ? styles.urgent : r.level === 'soon' ? styles.warn : styles.finding}>
          <span className={styles.level}>{common.levels[r.level]}</span>
          <h3>{t.results[r.id].title}</h3>
          <p>{t.results[r.id].text}</p>
          {r.link && links.includes(r.link) && <Link href={r.link}>{common.more}</Link>}
        </div>
      ))}
      {v.length > 0 && <button type="button" onClick={() => setV([])} className="btn btn-outline">{common.reset}</button>}
    </div>
  );
  return (
    <div>
      <p className={styles.small} style={{ margin: '0 0 1.5rem' }}>{t.intro}</p>
      <Choice legend={common.postop.urgent} options={t.qs.filter((o) => urgentIds.includes(o.id))} value={v} onChange={setV} multiple />
      <div aria-live="assertive" className={urgent ? styles.inline : undefined}>{urgent && result}</div>
      <Choice legend={common.postop.other} options={t.qs.filter((o) => !urgentIds.includes(o.id))} value={v} onChange={setV} multiple />
      <div aria-live="polite">{!urgent && result}</div>
    </div>
  );
}
