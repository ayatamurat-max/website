'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { BreathStrings } from '@/content/tools/types';
import Choice from './Choice';
import styles from './tools.module.css';

// En acil sonuç önce. Puan yok: araç tanı koymaz, yalnızca düzeni açıklar.
const ORDER = ['red', 'sleep', 'spray', 'same', 'switch', 'allergy'] as const;

/** links: yayında olan bağlantılar (ileri tarihli yazıya kırık bağlantı verilmesin) */
export default function Breath({ t, links }: { t: BreathStrings; links: string[] }) {
  const [v, setV] = useState<string[]>([]);
  const found = ORDER.filter((k) => v.includes(k) || (k === 'same' && v.includes('injury')));
  return (
    <div>
      <Choice legend={t.intro} options={t.qs} value={v} onChange={setV} multiple />
      <div className={styles.result} aria-live="polite">
        <h2>{t.result}</h2>
        {found.length === 0 && <p>{t.none}</p>}
        {found.map((k) => {
          const r = t.results[k];
          return (
            <div key={k} className={k === 'red' ? styles.warn : styles.finding}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              {r.link && links.includes(r.link) && <Link href={r.link}>{t.more}</Link>}
            </div>
          );
        })}
        {v.length > 0 && <button type="button" onClick={() => setV([])} className="btn btn-outline">{t.reset}</button>}
      </div>
    </div>
  );
}
