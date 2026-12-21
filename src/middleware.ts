import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleI18n = createMiddleware(routing);

/** Tarayıcısında sitenin dillerinden hiçbiri tanımlı olmayan ziyaretçi (ör. Lehçe, Rumence) */
function prefersOnlyUnsupported(header: string | null) {
  if (!header) return false; // Google botu dil bildirmez: Türkçe sürüm "/" adresinde kalır
  const langs = header.split(',').map((l) => l.split(';')[0].trim().toLowerCase().split('-')[0]).filter(Boolean);
  return langs.length > 0 && !langs.some((l) => l === '*' || (routing.locales as readonly string[]).includes(l));
}

export default function middleware(request: NextRequest) {
  if (prefersOnlyUnsupported(request.headers.get('accept-language'))) {
    const headers = new Headers(request.headers);
    headers.set('accept-language', 'en');
    return handleI18n(new NextRequest(request, { headers }));
  }
  return handleI18n(request);
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
