import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { fitTitle } from '@/i18n/metadata';
import { toolStrings } from './index';
import { toolAllowed, type ToolSlug } from './types';

/** Araç sayfalarının başlık, açıklama ve dil bağlantıları (slug yoksa araç listesi) */
export function toolMetadata(locale: string, slug?: ToolSlug): Metadata {
  const t = toolStrings(locale);
  const path = `/araclar${slug ? `/${slug}` : ''}`;
  const url = (l: string) => `${l === routing.defaultLocale ? '' : `/${l}`}${path}`;
  const languages: Record<string, string> = { 'x-default': url('en') };
  for (const l of routing.locales) if (!slug || toolAllowed(slug, l)) languages[l] = url(l);
  const name = slug ? t.info[slug].title : t.hubTitle;
  const title = fitTitle(`${name} | ${locale === 'en' ? 'Murat Ayata, MD' : 'Op. Dr. Murat Ayata'}`);
  const description = slug ? `${t.info[slug].desc} ${t.disclaimer}` : t.hubIntro;
  return { title, description, alternates: { canonical: url(locale), languages }, openGraph: { title, description, url: url(locale), siteName: 'Murat Ayata', locale, type: 'website' } };
}
