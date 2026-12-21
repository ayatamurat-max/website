'use client';

import { useState } from 'react';
import { emailUrl, usesEmailFirst, whatsappUrl } from '@/lib/contact';
import type { AssessmentStrings, Option } from '@/content/tools/types';
import Choice from './Choice';
import styles from './tools.module.css';

type Key = 'goal' | 'concern' | 'prior' | 'breath' | 'age' | 'when';
const OPTIONS: Record<Key, 'goals' | 'concerns' | 'priors' | 'breaths' | 'ages' | 'whens'> = {
  goal: 'goals', concern: 'concerns', prior: 'priors', breath: 'breaths', age: 'ages', when: 'whens',
};
const KEYS = Object.keys(OPTIONS) as Key[];

/** tr: aynı yanıtların Türkçesi; yabancı dildeki mesajın altına kliniğin okuması için eklenir */
export default function Assessment({ t, tr, locale }: { t: AssessmentStrings; tr: AssessmentStrings; locale: string }) {
  const [v, setV] = useState<Record<Key, string[]>>({ goal: [], concern: [], prior: [], breath: [], age: [], when: [] });
  const [country, setCountry] = useState('');
  const [health, setHealth] = useState('');
  const [copied, setCopied] = useState(false);

  const set = (k: Key) => (x: string[]) => setV({ ...v, [k]: x });
  const labels = (opts: Option[], ids: string[]) => opts.filter((o) => ids.includes(o.id)).map((o) => o.label).join(', ');
  const short = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, '');
  const ask = (s: string) => (/[?]$/.test(short(s)) ? short(s) : `${short(s)}:`);

  const lines = (s: AssessmentStrings) => KEYS.filter((k) => v[k].length > 0).map((k) => `• ${ask(s[k])} ${labels(s[OPTIONS[k]], v[k])}`);
  const answered = lines(t);
  if (country.trim()) answered.push(`• ${t.country}: ${country.trim()}`);
  if (health.trim()) answered.push(`• ${short(t.health)}: ${health.trim()}`);

  const message = answered.length === 0 ? '' : [
    t.greeting, '', ...answered,
    ...(locale === 'tr' ? [] : ['', '— TR —', ...lines(tr)]),
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* pano izni yoksa metin zaten ekranda seçilebilir */ }
  };

  const wa = <a key="wa" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={`btn ${usesEmailFirst(locale) ? 'btn-outline' : 'btn-primary'}`}>{t.whatsapp}</a>;
  const mail = <a key="mail" href={emailUrl(message, locale)} className={`btn ${usesEmailFirst(locale) ? 'btn-primary' : 'btn-outline'}`}>{t.email}</a>;

  return (
    <div>
      <Choice legend={t.goal} options={t.goals} value={v.goal} onChange={set('goal')} />
      <Choice legend={t.concern} options={t.concerns} value={v.concern} onChange={set('concern')} multiple />
      <Choice legend={t.prior} options={t.priors} value={v.prior} onChange={set('prior')} />
      <Choice legend={t.breath} options={t.breaths} value={v.breath} onChange={set('breath')} />
      <Choice legend={t.age} options={t.ages} value={v.age} onChange={set('age')} />
      {v.age.includes('u18') && <p className={styles.warn} role="status">{t.minor}</p>}
      <Choice legend={t.when} options={t.whens} value={v.when} onChange={set('when')} />

      <label className={styles.field}>
        <span className={styles.legend}>{t.country}</span>
        <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} maxLength={60} className={styles.input} autoComplete="off" />
      </label>
      <label className={styles.field}>
        <span className={styles.legend}>{t.health}</span>
        <textarea value={health} onChange={(e) => setHealth(e.target.value)} maxLength={600} rows={3} className={styles.input} />
        <span className={styles.small}>{t.healthHint}</span>
      </label>

      <div className={styles.result} aria-live="polite">
        <h2>{t.preview}</h2>
        {message ? (
          <>
            <pre className={styles.message}>{message}</pre>
            <div className={styles.actions}>
              {usesEmailFirst(locale) ? [mail, wa] : [wa, mail]}
              <button type="button" onClick={copy} className="btn btn-outline">{copied ? t.copied : t.copy}</button>
            </div>
          </>
        ) : <p>{t.empty}</p>}
        <p className={styles.small}>{t.privacy}</p>
      </div>
    </div>
  );
}
