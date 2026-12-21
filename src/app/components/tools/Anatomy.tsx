'use client';

import { useState } from 'react';
import type { AnatomyStrings } from '@/content/tools/types';
import styles from './tools.module.css';

// Numara konumları (çizimin 400 × 360 alanında)
const PIN: Record<string, [number, number]> = { septum: [200, 118], inferior: [152, 232], middle: [240, 158], valve: [226, 318], sinus: [82, 206] };

/** Sadeleştirilmiş önden kesit: septum, konkalar, valv, maksiller sinüsler */
export default function Anatomy({ t }: { t: AnatomyStrings }) {
  const [sel, setSel] = useState(t.parts[0].id);
  const part = t.parts.find((p) => p.id === sel)!;
  const cls = (id: string) => (sel === id ? styles.partOn : styles.part);

  const half = (
    <>
      <path d="M200 60 C178 62 166 84 164 118 C162 150 134 176 128 216 C124 250 142 274 172 276 L200 276 Z" className={styles.cavity} />
      <path d="M112 150 C84 142 52 152 46 186 C40 222 56 256 88 258 C108 258 116 238 114 214 C112 192 118 166 112 150 Z" className={cls('sinus')} />
      <path d="M168 126 C160 140 164 150 172 158 C182 168 186 182 178 186 C168 190 160 172 154 158" className={cls('middle')} />
      <path d="M134 204 C144 196 160 204 172 218 C184 232 186 252 172 254 C154 256 142 240 132 226 Z" className={cls('inferior')} />
      <path d="M176 292 C160 300 154 322 164 336 C176 344 190 336 192 318 L192 292 Z" className={cls('valve')} />
    </>
  );

  return (
    <div>
      <p className={styles.small}>{t.hint}</p>
      <div className={styles.anatomy}>
        <svg viewBox="0 0 400 360" className={styles.svg} role="group" aria-label={t.hint}>
          {half}
          <g transform="translate(400 0) scale(-1 1)">{half}</g>
          <path d="M196 60 C197 110 205 150 199 196 C196 230 197 270 197 336 L203 336 C203 270 203 230 206 196 C211 150 203 110 204 60 Z" className={cls('septum')} />
          {t.parts.map((p, i) => (
            <g key={p.id} onClick={() => setSel(p.id)} className={styles.pin} aria-hidden="true">
              <circle cx={PIN[p.id][0]} cy={PIN[p.id][1]} r="22" fill="transparent" />
              <circle cx={PIN[p.id][0]} cy={PIN[p.id][1]} r="13" className={sel === p.id ? styles.pinOn : styles.pinDot} />
              <text x={PIN[p.id][0]} y={PIN[p.id][1] + 5} textAnchor="middle">{i + 1}</text>
            </g>
          ))}
        </svg>
        <div>
          <div className={styles.options}>
            {t.parts.map((p, i) => (
              <button key={p.id} type="button" aria-pressed={sel === p.id} onClick={() => setSel(p.id)} className={`${styles.option} ${sel === p.id ? styles.optionOn : ''}`}>{i + 1}. {p.name}</button>
            ))}
          </div>
          <div className={styles.result} aria-live="polite">
            <h2>{part.name}</h2>
            <p>{part.job}</p>
            <p>{part.problem}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
