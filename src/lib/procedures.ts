// İşlem sayfaları ve onam formları arasındaki eşleşme: formdan sayfaya bağlantı vermek için.
const BY_CONSENT: Record<string, { key: string; href: string }> = {
  rinoplasti: { key: 'rhinoplasty', href: '/rinoplasti' },
  septoplasti: { key: 'septoplasty', href: '/septoplasti' },
  otoplasti: { key: 'otoplasty', href: '/kepce-kulak' },
  blefaroplasti: { key: 'blepharoplasty', href: '/goz-kapagi-estetigi' },
  'gidi-liposuction': { key: 'neck', href: '/boyun-gidi-estetigi' },
  'derin-boyun-germe': { key: 'neck', href: '/boyun-gidi-estetigi' },
  'temporal-lift': { key: 'temporalLift', href: '/temporal-lift' },
  botoks: { key: 'botox', href: '/botoks' },
  dolgu: { key: 'filler', href: '/dermal-dolgu' },
  mezoterapi: { key: 'meso', href: '/mezoterapi-prp' },
  prp: { key: 'meso', href: '/mezoterapi-prp' },
};

export function procedureOfConsent(slug: string) {
  return BY_CONSENT[slug];
}
