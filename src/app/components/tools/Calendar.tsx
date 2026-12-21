'use client';

import { useState } from 'react';
import type { CalendarStrings } from '@/content/tools/types';
import styles from './tools.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days));
}
const compact = (d: Date) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1');

/** iCalendar satırları en çok 75 bayt olmalı; uzun satırlar bölünür */
function fold(line: string) {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (enc.encode(cur + ch).length > 73) { out.push(cur); cur = ' '; }
    cur += ch;
  }
  return [...out, cur].join('\r\n');
}

export default function Calendar({ t, locale }: { t: CalendarStrings; locale: string }) {
  const [date, setDate] = useState('');
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date);
  const fmt = new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' });

  const download = () => {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//muratayata.com//Recovery//EN', 'CALSCALE:GREGORIAN'];
    for (const it of t.items) {
      const start = addDays(date, it.day);
      lines.push(
        'BEGIN:VEVENT', `UID:${compact(start)}-${it.day}@muratayata.com`, `DTSTAMP:${compact(new Date())}T000000Z`,
        `DTSTART;VALUE=DATE:${compact(start)}`, `DTEND;VALUE=DATE:${compact(addDays(date, it.day + 1))}`,
        `SUMMARY:${esc(it.title)}`, `DESCRIPTION:${esc(it.text)}`, 'END:VEVENT'
      );
    }
    lines.push('END:VCALENDAR');
    const url = URL.createObjectURL(new Blob([lines.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${t.fileName}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div>
      <label className={styles.field}>
        <span className={styles.legend}>{t.date}</span>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={styles.input} />
      </label>
      <div className={styles.result} aria-live="polite">
        {!valid && <p>{t.pick}</p>}
        <ol className={styles.timeline}>
          {t.items.map((it) => (
            <li key={it.day}>
              {valid && <time dateTime={addDays(date, it.day).toISOString().slice(0, 10)}>{fmt.format(addDays(date, it.day))}</time>}
              <strong>{it.title}</strong>
              <span>{it.text}</span>
            </li>
          ))}
        </ol>
        {valid && <button type="button" onClick={download} className="btn btn-primary">{t.download}</button>}
        <p className={styles.small}>{t.hint}</p>
      </div>
    </div>
  );
}
