import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from './routing';

export const SITE_URL = 'https://www.muratayata.com';

/** Google sonuçlarında kesilmesin diye uzun başlıklarda sondaki isim bölümü atılır */
export function fitTitle(title: string, max = 65): string {
  const i = title.lastIndexOf(' | ');
  return title.length > max && i > 0 ? title.slice(0, i) : title;
}

export type MetaPage = string; // Meta.<page>Title ve Meta.<page>Desc anahtarları

function localizedPath(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  if (path === '/') return prefix || '/';
  return `${prefix}${path}`;
}

/**
 * Her dil için ayrı başlık/açıklama, canonical adres ve hreflang alternatifleri üretir.
 */
export async function buildMetadata(locale: string, page: MetaPage, path: string): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'Meta' });
  // Ana sayfada isim başta olduğu için kısaltılmaz
  const title = page === 'home' ? t('homeTitle') : fitTitle(t(`${page}Title`));
  const description = t(`${page}Desc`);

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = localizedPath(l, path);
  }
  // Dili desteklenmeyen ziyaretçiye İngilizce önerilir
  languages['x-default'] = localizedPath('en', path);

  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages
    },
    openGraph: {
      title,
      description,
      url: localizedPath(locale, path),
      siteName: 'Murat Ayata',
      locale,
      type: 'website',
      images: ['/images/hero-bg.jpg']
    }
  };
}
