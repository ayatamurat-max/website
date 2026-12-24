// Etkileşimli araçlar. Metinler dil dosyalarında (tr.ts, en.ts ...), ekranlar src/app/components/tools altında.
export const TOOL_SLUGS = [
  'on-degerlendirme', 'seyahat-planlayici', 'iyilesme-takvimi', 'nefes-testi', 'cerrah-kontrol-listesi', 'burun-anatomisi',
  'kulak-testi', 'horlama-testi', 'ameliyat-sonrasi', 'kristal-oyunu',
] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];

/** Araçlar sayfasında ayrı "Oyunlar" başlığı altında durur */
export const GAMES: readonly string[] = ['kristal-oyunu'];

/** Sağlık turizmi araçları Türkçede yoktur (planlayıcıda fiyat var). */
const NOT_IN_TURKISH: string[] = ['seyahat-planlayici', 'cerrah-kontrol-listesi'];

export function toolAllowed(slug: string, locale: string): boolean {
  return !(locale === 'tr' && NOT_IN_TURKISH.includes(slug));
}

export type Option = { id: string; label: string };
export type Info = { title: string; desc: string };

export type AssessmentStrings = {
  goal: string; goals: Option[];
  concern: string; concerns: Option[];
  prior: string; priors: Option[];
  breath: string; breaths: Option[];
  age: string; ages: Option[]; minor: string;
  health: string; healthHint: string;
  country: string; when: string; whens: Option[];
  preview: string; greeting: string; empty: string;
  whatsapp: string; email: string; copy: string; copied: string; privacy: string;
};
export type PlannerStrings = {
  proc: string; procs: Option[];
  from: string; froms: Option[];
  option: string; optionFull: string; optionTwo: string;
  people: string; daily: string; own: string; hotel: string; travel: string;
  route: string; routeCar: string; routeSofia: string; routePlane: string; routeOther: string;
  stay: string; stays: Record<string, string>; stayTwo: string; flyNote: string;
  budget: string; surgery: string; surgeryAsk: string; food: string; days: string; total: string; notIncluded: string; ask: string;
};
export type CalendarStrings = {
  date: string; pick: string; items: { day: number; title: string; text: string }[];
  download: string; hint: string; fileName: string;
};
export type BreathStrings = {
  intro: string; qs: Option[]; result: string; none: string;
  results: Record<'red' | 'sleep' | 'spray' | 'same' | 'switch' | 'allergy', { title: string; text: string; link?: string }>;
  more: string; reset: string;
};
export type ChecklistStrings = { items: { q: string; why: string }[]; progress: string; print: string; reset: string };
export type AnatomyStrings = { hint: string; parts: { id: string; name: string; job: string; problem: string }[] };

export type ToolStrings = {
  /** Araçlar sayfasındaki ikinci başlık ve oyun kartının etiketi */
  games: string; gameTag: string;
  tag: string; hubTitle: string; hubIntro: string; open: string; back: string; disclaimer: string;
  info: Record<ToolSlug, Info>;
  assessment: AssessmentStrings;
  planner: PlannerStrings | null;
  calendar: CalendarStrings;
  breath: BreathStrings;
  checklist: ChecklistStrings | null;
  anatomy: AnatomyStrings;
};
