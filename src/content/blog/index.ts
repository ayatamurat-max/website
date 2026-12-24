import type { Post, PostTranslation } from './types';
import rhinoplastyRecovery from './posts/rhinoplasty-recovery';
import septoplastyVsRhinoplasty from './posts/septoplasty-vs-rhinoplasty';
import planningRhinoplastyTurkiye from './posts/planning-rhinoplasty-turkiye';
import historyOfRhinoplasty from './posts/history-of-rhinoplasty';
import nasalSprayAddiction from './posts/nasal-spray-addiction';
import deviatedSeptum from './posts/deviated-septum-surgery';
import botoxFacts from './posts/botox-facts';
import earwax from './posts/earwax';
import coldWeather from './posts/cold-weather-illness';
import mouthTaping from './posts/mouth-taping';
import nasalRinseWater from './posts/nasal-rinse-water';
import suddenHearingLoss from './posts/sudden-hearing-loss';
import nasalCycle from './posts/nasal-cycle';
import aiFace from './posts/ai-face';
import naturalNose from './posts/natural-nose';
import preventativeBotox from './posts/preventative-botox';
import faceTaping from './posts/face-taping';
import noseFiller from './posts/nose-filler';
import fillerNotAlwaysAnswer from './posts/filler-not-always-answer';
import rhinoplastyConsultation from './posts/rhinoplasty-consultation';
import rhinoplastyAbroadAftercare from './posts/rhinoplasty-abroad-aftercare';
import cyclamenSinusitis from './posts/cyclamen-sinusitis';
import magnesiumBotox from './posts/magnesium-botox';
import mesotherapyEvidence from './posts/mesotherapy-evidence';
import salmonDna from './posts/salmon-dna';
import rhinoplastyCostTurkey from './posts/rhinoplasty-cost-turkey';
import isRhinoplastyInTurkeySafe from './posts/is-rhinoplasty-in-turkey-safe';import gettingToKirklareliForRhinoplasty from './posts/getting-to-kirklareli-for-rhinoplasty';import rhinoplastyEntSurgeonBreathing from './posts/rhinoplasty-ent-surgeon-breathing';import piezoRhinoplasty from './posts/piezo-rhinoplasty';import whatIsATemporalLift from './posts/what-is-a-temporal-lift';import revisionRhinoplastyWhenAndWhy from './posts/revision-rhinoplasty-when-and-why';import tonsilAdenoidSurgeryRecovery from './posts/tonsil-adenoid-surgery-recovery';import thickSkinRhinoplasty from './posts/thick-skin-rhinoplasty';import parotidSurgeryFacialNerveRecovery from './posts/parotid-surgery-facial-nerve-recovery';import maleRhinoplasty from './posts/male-rhinoplasty';import howToRinseYourNoseWithSaltWater from './posts/how-to-rinse-your-nose-with-salt-water';import rhinoplastySimulation3dAi from './posts/rhinoplasty-simulation-3d-ai';import whyIsMyEarBlocked from './posts/why-is-my-ear-blocked';import sleepingWithMouthOpen from './posts/sleeping-with-mouth-open';import doSalmonDnaCreamsWork from './posts/do-salmon-dna-creams-work';import preservationVsStructuralRhinoplasty from './posts/preservation-vs-structural-rhinoplasty';import whatIsVertigoBppvEarCrystals from './posts/what-is-vertigo-bppv-ear-crystals';
// Yeni yazıyı buraya ekleyin.
const ALL: Post[] = [
  whatIsVertigoBppvEarCrystals,
  preservationVsStructuralRhinoplasty,
  doSalmonDnaCreamsWork,
  sleepingWithMouthOpen,
  whyIsMyEarBlocked,
  rhinoplastySimulation3dAi,
  howToRinseYourNoseWithSaltWater,
  maleRhinoplasty,
  parotidSurgeryFacialNerveRecovery,
  thickSkinRhinoplasty,
  tonsilAdenoidSurgeryRecovery,
  revisionRhinoplastyWhenAndWhy,
  whatIsATemporalLift,
  piezoRhinoplasty,
  rhinoplastyEntSurgeonBreathing,
  gettingToKirklareliForRhinoplasty,
  isRhinoplastyInTurkeySafe,
  rhinoplastyCostTurkey,
  salmonDna,
  mesotherapyEvidence,
  magnesiumBotox,
  cyclamenSinusitis,
  noseFiller,
  fillerNotAlwaysAnswer,
  rhinoplastyConsultation,
  rhinoplastyAbroadAftercare,
  mouthTaping,
  nasalRinseWater,
  suddenHearingLoss,
  nasalCycle,
  aiFace,
  naturalNose,
  preventativeBotox,
  faceTaping,
  historyOfRhinoplasty,
  nasalSprayAddiction,
  deviatedSeptum,
  botoxFacts,
  coldWeather,
  earwax,
  planningRhinoplastyTurkiye,
  septoplastyVsRhinoplasty,
  rhinoplastyRecovery,
];

/** Yeniden eskiye sıralı */
export const posts: Post[] = [...ALL].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

/** Türkiye saatine göre bugünün tarihi (YYYY-MM-DD) */
function todayInIstanbul(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
}

/** Yayın günü gelmiş ve taslak olmayan yazı. BLOG_PREVIEW=1 ile (yalnızca önizleme için) hepsi görünür. */
export function isPublished(post: Post): boolean {
  if (process.env.BLOG_PREVIEW === '1') return true;
  return !post.draft && post.date <= todayInIstanbul();
}

/** Yazı bu dilde gösterilebilir mi? (yayın günü, taslak, excludeLocales) */
export function isVisibleIn(post: Post, locale: string): boolean {
  if (!isPublished(post)) return false;
  return !(post.excludeLocales as string[] | undefined)?.includes(locale);
}

/** Belirli bir dilde listelenecek yazılar */
export function postsFor(locale: string): Post[] {
  return posts.filter((p) => isVisibleIn(p, locale));
}

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** İstenen dildeki çeviri; yoksa İngilizce. */
export function getTranslation(post: Post, locale: string): { t: PostTranslation; lang: string; isFallback: boolean } {
  const tr = post.translations[locale as keyof Post['translations']];
  if (tr) return { t: tr, lang: locale, isFallback: false };
  return { t: post.translations.en, lang: 'en', isFallback: locale !== 'en' };
}

/** Yazının altındaki "İlgili yazılar": önce elle seçilenler, sonra aynı işleme ait olanlar */
export function relatedPosts(post: Post, locale: string, max = 3): Post[] {
  const pool = postsFor(locale).filter((p) => p.slug !== post.slug);
  const picked = (post.relatedSlugs ?? []).map((s) => pool.find((p) => p.slug === s)).filter((p): p is Post => !!p);
  const same = pool.filter((p) => p.procedure?.href === post.procedure?.href);
  return [...new Set([...picked, ...same, ...pool])].slice(0, max);
}

/** Bir işlem sayfasına ait yazılar */
export function postsForProcedure(href: string, locale: string, max = 6): Post[] {
  return postsFor(locale).filter((p) => p.procedure?.href === href).slice(0, max);
}

/** Bir onam formuna ait yazılar */
export function postsForConsent(slug: string, locale: string): Post[] {
  return postsFor(locale).filter((p) => p.consent?.includes(slug));
}

/** Sitenin son içerik güncellemesi: yayımlanmış en yeni yazının tarihi */
export function lastContentDate(): string {
  return posts.find(isPublished)?.date ?? posts[posts.length - 1].date;
}

export function availableLocales(post: Post): string[] {
  return Object.keys(post.translations).filter((l) => isVisibleIn(post, l));
}

export type { Post, PostTranslation, Block } from './types';
