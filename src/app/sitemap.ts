import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/i18n/metadata';
import { posts, availableLocales } from '@/content/blog';
import { CONSENT_SLUGS, consentLocales } from '@/content/consent';
import { TOOL_SLUGS, toolAllowed } from '@/content/tools/types';
import { reviewsAllowed } from '@/content/reviews';

// Google'a sitedeki tüm sayfaları bildirir: /sitemap.xml
export const revalidate = 3600; // ileri tarihli yazılar günü gelince eklensin

const PAGES = [
  '', '/hakkimda', '/international-patients', '/rinoplasti', '/septoplasti', '/kepce-kulak',
  '/goz-kapagi-estetigi', '/boyun-gidi-estetigi', '/temporal-lift', '/cerrahi-islemler', '/medikal-islemler',
  '/botoks', '/dermal-dolgu', '/mezoterapi-prp', '/ameliyatsiz-yuz-genclestirme',
  '/blog', '/iletisim', '/gizlilik-politikasi', '/belgeler', '/belgeler/onam-formlari',
];

const url = (locale: string, path: string) =>
  `${SITE_URL}${locale === routing.defaultLocale ? '' : `/${locale}`}${path}` || SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of PAGES) {
    const languages = Object.fromEntries(routing.locales.map((l) => [l, url(l, path)]));
    for (const locale of routing.locales) {
      entries.push({ url: url(locale, path), alternates: { languages } });
    }
  }

  for (const path of ['/araclar', ...TOOL_SLUGS.map((s) => `/araclar/${s}`)]) {
    const locales = routing.locales.filter((l) => path === '/araclar' || toolAllowed(path.slice(9), l));
    const languages = Object.fromEntries(locales.map((l) => [l, url(l, path)]));
    for (const locale of locales) entries.push({ url: url(locale, path), alternates: { languages } });
  }

  for (const post of posts) {
    const locales = availableLocales(post);
    const path = `/blog/${post.slug}`;
    const languages = Object.fromEntries(locales.map((l) => [l, url(l, path)]));
    for (const locale of locales) {
      entries.push({ url: url(locale, path), lastModified: post.date, alternates: { languages } });
    }
  }

  for (const slug of CONSENT_SLUGS) {
    const locales = consentLocales(slug);
    const path = `/belgeler/onam-formlari/${slug}`;
    const languages = Object.fromEntries(locales.map((l) => [l, url(l, path)]));
    for (const locale of locales) {
      entries.push({ url: url(locale, path), alternates: { languages } });
    }
  }

  // Hasta yorumları sayfası yalnızca yabancı dillerde vardır (Türkçe sürüm yok)
  {
    const locales = routing.locales.filter((l) => reviewsAllowed(l));
    const languages = Object.fromEntries(locales.map((l) => [l, url(l, '/reviews')]));
    for (const locale of locales) {
      entries.push({ url: url(locale, '/reviews'), alternates: { languages } });
    }
  }

  return entries;
}
