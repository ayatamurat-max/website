'use client';

import { useState } from 'react';
import { emailUrl, usesEmailFirst, whatsappUrl } from '@/lib/contact';
import type { PlannerStrings } from '@/content/tools/types';
import Choice from './Choice';
import styles from './tools.module.css';

/** Standart ilk rinoplasti ücreti. Diğer ameliyatlarda fiyat görüşmeden sonra bildirilir. */
const RHINO_PRICE = 2300;
const DAYS: Record<string, number> = { rhino: 7, revision: 7, septo: 4, lid: 7, neck: 7 };

export default function Planner({ t, locale }: { t: PlannerStrings; locale: string }) {
  const [proc, setProc] = useState('rhino');
  const [from, setFrom] = useState(t.froms[0].id);
  const [option, setOption] = useState('full');
  const [people, setPeople] = useState(1);
  const [daily, setDaily] = useState(70);
  const [hotel, setHotel] = useState('');
  const [travel, setTravel] = useState('');

  // İki kısa yolculuk yalnızca Bulgaristan'dan arabayla ve ilk rinoplastide sunulur
  const canSplit = proc === 'rhino' && (from === 'bgsea' || from === 'bgwest');
  const split = canSplit && option === 'two';
  const days = split ? 4 : DAYS[proc]; // 3 gün + atel için dönüş günü

  const num = (s: string) => Math.max(0, Number(s) || 0);
  const food = days * daily * people;
  const total = RHINO_PRICE + food + num(hotel) + num(travel);
  const eur = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

  const route = { plane: t.routePlane, bgsea: t.routeCar, bgwest: t.routeSofia, other: t.routeOther }[from];
  const ask = `${t.ask}: ${t.procs.find((p) => p.id === proc)!.label}, ${t.froms.find((f) => f.id === from)!.label}, ${days} ${t.days}, ${t.people}: ${people}`;
  const askProps = usesEmailFirst(locale) ? { href: emailUrl(ask) } : { href: whatsappUrl(ask), target: '_blank', rel: 'noopener noreferrer' };

  return (
    <div>
      <Choice legend={t.proc} options={t.procs} value={[proc]} onChange={([x]) => setProc(x)} />
      <Choice legend={t.from} options={t.froms} value={[from]} onChange={([x]) => setFrom(x)} />
      {canSplit && (
        <Choice legend={t.option} options={[{ id: 'full', label: t.optionFull }, { id: 'two', label: t.optionTwo }]} value={[option]} onChange={([x]) => setOption(x)} />
      )}
      <Choice legend={t.people} options={['1', '2', '3'].map((n) => ({ id: n, label: n }))} value={[String(people)]} onChange={([x]) => setPeople(Number(x))} />
      <label className={styles.field}>
        <span className={styles.legend}>{t.daily}: <strong>{eur(daily)}</strong></span>
        <input type="range" min={50} max={100} step={5} value={daily} onChange={(e) => setDaily(Number(e.target.value))} className={styles.range} />
      </label>
      <fieldset className={styles.field}>
        <legend>{t.own}</legend>
        <div className={styles.two}>
          <label><span className={styles.small}>{t.hotel}</span><input type="number" min={0} inputMode="numeric" value={hotel} onChange={(e) => setHotel(e.target.value)} className={styles.input} /></label>
          <label><span className={styles.small}>{t.travel}</span><input type="number" min={0} inputMode="numeric" value={travel} onChange={(e) => setTravel(e.target.value)} className={styles.input} /></label>
        </div>
      </fieldset>

      <div className={styles.result} aria-live="polite">
        <h2>{t.route}</h2>
        <p>{route}</p>
        <h2>{t.stay}</h2>
        <p>{split ? t.stayTwo : t.stays[proc]}</p>
        {from === 'plane' && proc !== 'septo' && <p className={styles.warn}>{t.flyNote}</p>}
        <h2>{t.budget}</h2>
        <dl className={styles.budget}>
          <div><dt>{proc === 'rhino' ? t.surgery : t.procs.find((p) => p.id === proc)!.label}</dt><dd>{proc === 'rhino' ? eur(RHINO_PRICE) : t.surgeryAsk}</dd></div>
          <div><dt>{t.food} ({days} {t.days} × {people})</dt><dd>{eur(food)}</dd></div>
          {num(hotel) > 0 && <div><dt>{t.hotel}</dt><dd>{eur(num(hotel))}</dd></div>}
          {num(travel) > 0 && <div><dt>{t.travel}</dt><dd>{eur(num(travel))}</dd></div>}
          {/* Ameliyat ücreti belli değilken toplam göstermek yanıltıcı olur */}
          {proc === 'rhino' && <div className={styles.total}><dt>{t.total}</dt><dd>{eur(total)}</dd></div>}
        </dl>
        <p className={styles.small}>{t.notIncluded}</p>
        <a {...askProps} className="btn btn-primary">{t.ask}</a>
      </div>
    </div>
  );
}
