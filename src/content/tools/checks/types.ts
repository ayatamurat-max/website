// Belirti rehberleri: kulak, horlama, ameliyat sonrası. Metinler dil dosyalarında, kurallar burada (dilden bağımsız).
import type { Option } from '../types';

export type Level = 'now' | 'call' | 'write' | 'soon' | 'info' | 'ok';
export type Rule = { id: string; level: Level; any: string[]; with?: string[]; unless?: string[]; link?: string };

/** Sıra önemlidir. "now" bulunursa yalnızca o gösterilir: acil bir belirtinin yanında "kir olabilir" denmez. */
export const EAR_RULES: Rule[] = [
  { id: 'neuro', level: 'now', any: ['neuro'] },
  { id: 'injury', level: 'now', any: ['injury'] },
  { id: 'behind', level: 'now', any: ['behind'] },
  { id: 'sudden', level: 'now', any: ['sudden'], link: '/blog/sudden-hearing-loss' },
  { id: 'pain', level: 'soon', any: ['pain'] },
  { id: 'ring', level: 'soon', any: ['ring'], link: '/blog/what-is-vertigo-bppv-ear-crystals' },
  { id: 'long', level: 'soon', any: ['long'] },
  { id: 'child', level: 'info', any: ['child'] },
  { id: 'cold', level: 'info', any: ['cold'] },
  { id: 'flight', level: 'info', any: ['flight'] },
  { id: 'wax', level: 'info', any: ['wax'], link: '/blog/earwax-cotton-swabs' },
  { id: 'jaw', level: 'info', any: ['jaw'] },
];

const APNEA = ['stops', 'choke', 'sleepy'];
export const SNORE_RULES: Rule[] = [
  { id: 'drive', level: 'now', any: ['drive'] },
  { id: 'apnea', level: 'soon', any: APNEA },
  { id: 'risk', level: 'soon', any: ['morning', 'pressure'], with: ['loud'], unless: APNEA },
  { id: 'child', level: 'soon', any: ['child'] },
  { id: 'nose', level: 'info', any: ['nose'], link: '/araclar/nefes-testi' },
  { id: 'habits', level: 'info', any: ['evening', 'weight', 'back'] },
  { id: 'loud', level: 'info', any: ['loud'], unless: [...APNEA, 'morning', 'pressure'] },
  { id: 'other', level: 'info', any: ['morning', 'pressure'], unless: [...APNEA, 'loud'] },
];

export function match(rules: Rule[], v: string[]): Rule[] {
  const hit = (ids: string[]) => ids.some((x) => v.includes(x));
  const found = rules.filter((r) => hit(r.any) && (!r.with || hit(r.with)) && !(r.unless && hit(r.unless)));
  const now = found.filter((r) => r.level === 'now');
  return now.length > 0 ? now : found;
}

export const PERIODS = ['d0', 'd3', 'w2', 'm2'] as const;
/** Rinoplasti / septoplasti sonrası: belirti → [0–2. gün, 3–7. gün, 2–6. hafta, 6. haftadan sonra] */
export const POSTOP: Record<string, [Level, Level, Level, Level]> = {
  bleed: ['now', 'now', 'now', 'now'],
  breath: ['now', 'now', 'now', 'now'],
  vision: ['now', 'now', 'now', 'now'],
  toxic: ['now', 'now', 'now', 'now'],
  fluid: ['now', 'now', 'now', 'now'],
  blocked: ['now', 'now', 'now', 'call'],
  fever: ['call', 'call', 'call', 'call'],
  hit: ['call', 'call', 'call', 'call'],
  ooze: ['ok', 'ok', 'write', 'write'],
  swelling: ['ok', 'ok', 'ok', 'ok'],
  stuffy: ['ok', 'ok', 'ok', 'write'],
  ache: ['ok', 'ok', 'write', 'write'],
  numb: ['ok', 'ok', 'ok', 'ok'],
  crust: ['ok', 'ok', 'ok', 'write'],
  smell: ['ok', 'ok', 'ok', 'write'],
  shape: ['ok', 'ok', 'ok', 'ok'],
};
/** İlk grupta gösterilen, önce sorulan belirtiler */
export const URGENT = ['bleed', 'breath', 'vision', 'toxic', 'fluid', 'blocked', 'fever', 'hit'];

export const SOURCES: Record<string, { name: string; url: string }[]> = {
  'kulak-testi': [
    { name: 'AAO-HNS. Clinical Practice Guideline: Sudden Hearing Loss (Update)', url: 'https://pubmed.ncbi.nlm.nih.gov/31369359/' },
    { name: 'NHS. Earache', url: 'https://www.nhs.uk/symptoms/earache/' },
    { name: 'NHS. Hearing loss', url: 'https://www.nhs.uk/conditions/hearing-loss/' },
  ],
  'horlama-testi': [
    { name: 'NHS. Sleep apnoea', url: 'https://www.nhs.uk/conditions/sleep-apnoea' },
    { name: 'NHS inform. Obstructive sleep apnoea', url: 'https://nhsinform.scot/illnesses-and-conditions/brain-nerves-and-spinal-cord/obstructive-sleep-apnoea' },
  ],
  'ameliyat-sonrasi': [
    { name: 'The Princess Alexandra Hospital NHS Trust. After Nasal Surgery', url: 'https://www.pah.nhs.uk/wp-content/uploads/2026/07/After_Nasal_Surgery_PIL_-_v1.pdf' },
  ],
  'kristal-oyunu': [
    { name: 'AAO-HNS. Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update)', url: 'https://pubmed.ncbi.nlm.nih.gov/28248609/' },
    { name: 'NHS. Vertigo', url: 'https://www.nhs.uk/conditions/vertigo/' },
  ],
};

export type Entry = { title: string; text: string };
export type QuizStrings = { intro: string; qs: Option[]; none: string; results: Record<string, Entry> };
export type PostopStrings = {
  note: string; period: string; periods: Option[]; pick: string; none: string;
  urgent: string; other: string;
  /** more: beklenen süre geçtiyse ya da belirti her zaman başvuru gerektiriyorsa; ok: beklenen dönemde */
  items: Record<string, { label: string; ok?: string; more?: string }>;
  okNote: string; contact: string; message: string; form: string;
};
export type ChecksStrings = {
  result: string; more: string; reset: string; sources: string; call: string; whatsapp: string;
  levels: Record<Level, string>;
  ear: QuizStrings; snore: QuizStrings; postop: PostopStrings;
};
