'use client';

import { useState } from 'react';
import type { ChecklistStrings } from '@/content/tools/types';
import styles from './tools.module.css';

export default function Checklist({ t }: { t: ChecklistStrings }) {
  const [on, setOn] = useState<number[]>([]);
  return (
    <div>
      <p className={styles.progress} aria-live="polite">{on.length} / {t.items.length} {t.progress}</p>
      <ul className={styles.checks}>
        {t.items.map((it, i) => (
          <li key={it.q}>
            <label>
              <input type="checkbox" checked={on.includes(i)} onChange={() => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])} />
              <span><strong>{it.q}</strong><span>{it.why}</span></span>
            </label>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button type="button" onClick={() => window.print()} className="btn btn-primary">{t.print}</button>
        {on.length > 0 && <button type="button" onClick={() => setOn([])} className="btn btn-outline">{t.reset}</button>}
      </div>
    </div>
  );
}
