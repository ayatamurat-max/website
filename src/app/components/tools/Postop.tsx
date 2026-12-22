'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { CLINIC } from '@/lib/clinic';
import { emailUrl, usesEmailFirst, whatsappUrl } from '@/lib/contact';
import { PERIODS, POSTOP, URGENT, type ChecksStrings, type Level } from '@/content/tools/checks/types';
import Choice from './Choice';
import styles from './tools.module.css';

const ORDER: Level[] = ['now', 'call', 'write', 'ok'];
const BOX: Partial<Record<Level, string>> = { now: styles.urgent, call: styles.warn };

/** Ameliyat sonrası belirti rehberi. Acil belirtiler, dönem seçilmeden de yanıt verir. */
export default function Postop({ common, locale, email }: { common: ChecksStrings; locale: string; email: string }) {
  const t = common.postop;
  const [period, setPeriod] = useState<string[]>([]);
  const [v, setV] = useState<string[]>([]);

  const ids = Object.keys(POSTOP);
  const options = (list: string[]) => list.map((id) => ({ id, label: t.items[id].label }));
  const i = PERIODS.findIndex((p) => p === period[0]);
  /** Dönem seçilmediyse yalnızca her dönemde başvuru gerektiren belirtiler yanıtlanır (dönemlerin en acili alınır) */
  const levelOf = (id: string): Level | null => (i >= 0 ? POSTOP[id][i] : URGENT.includes(id) ? POSTOP[id][0] : null);

  const all = ids.filter((id) => v.includes(id)).map((id) => ({ id, level: levelOf(id) }));
  const known = all.filter((x): x is { id: string; level: Level } => x.level !== null);
  const now = known.filter((x) => x.level === 'now');
  const found = (now.length > 0 ? now : known).sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
  const contact = found.some((x) => x.level !== 'ok');
  const pickNeeded = now.length === 0 && all.length > known.length;

  const urgent = now.length > 0;
  const result = (
    <div className={styles.result}>
      <h2>{common.result}</h2>
      {v.length === 0 && <p>{t.none}</p>}
      {found.map(({ id, level }) => (
        <div key={id} className={BOX[level] ?? styles.finding}>
          <span className={styles.level}>{common.levels[level]}</span>
          <h3>{t.items[id].label}</h3>
          <p>{level === 'ok' ? t.items[id].ok : t.items[id].more}</p>
        </div>
      ))}
      {pickNeeded && <p>{t.pick}</p>}
      {found.length > 0 && !contact && <p>{t.okNote}</p>}
      {contact && <p><strong>{t.contact}</strong></p>}
      {found.length > 0 && (
        <div className={styles.actions}>
          <a href={`tel:${CLINIC.phoneTel}`} className={`btn ${contact ? 'btn-primary' : 'btn-outline'}`}>{common.call}</a>
          {usesEmailFirst(locale)
            ? <a href={emailUrl(t.message, locale)} className="btn btn-outline">{email}</a>
            : <a href={whatsappUrl(t.message)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">{common.whatsapp}</a>}
        </div>
      )}
      {v.length > 0 && <button type="button" onClick={() => { setV([]); setPeriod([]); }} className={styles.resetLink}>{common.reset}</button>}
    </div>
  );

  return (
    <div>
      <p className={styles.small} style={{ margin: '0 0 1.5rem' }}>{t.note}</p>
      <Choice legend={t.urgent} options={options(URGENT)} value={v} onChange={setV} multiple />
      <div aria-live="assertive" className={urgent ? styles.inline : undefined}>{urgent && result}</div>
      <Choice legend={t.period} options={t.periods} value={period} onChange={setPeriod} />
      <Choice legend={t.other} options={options(ids.filter((id) => !URGENT.includes(id)))} value={v} onChange={setV} multiple />
      <div aria-live="polite">{!urgent && result}</div>
      <p className={styles.small}><Link href="/belgeler/onam-formlari/rinoplasti">{t.form}</Link></p>
    </div>
  );
}
