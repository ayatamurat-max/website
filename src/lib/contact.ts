import { CLINIC } from './clinic';

/**
 * Ziyaretçinin diline göre ana iletişim kanalı.
 * WhatsApp Şubat 2026'dan beri Rusya'da engelli olduğu için Rusça sayfalarda ana düğmeler e-posta açar;
 * WhatsApp, Rusya dışında yaşayanlar için iletişim sayfasında ikinci seçenek olarak durur.
 */
export function usesEmailFirst(locale: string) {
  return locale === 'ru';
}

const EMAIL_SUBJECT: Record<string, string> = {
  ru: 'Онлайн-консультация', tr: 'Online ön görüşme', de: 'Online-Videosprechstunde', fr: 'Consultation vidéo', bg: 'Онлайн видео консултация',
};

export function whatsappUrl(message?: string) {
  return `https://wa.me/${CLINIC.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function emailUrl(message?: string, locale = 'ru') {
  const body = message ? `&body=${encodeURIComponent(message)}` : '';
  return `mailto:${CLINIC.email}?subject=${encodeURIComponent(EMAIL_SUBJECT[locale] ?? 'Online video consultation')}${body}`;
}

/** <a> etiketine doğrudan yayılacak özellikler */
export function primaryContact(locale: string, message?: string): { href: string; target?: string; rel?: string } {
  return usesEmailFirst(locale)
    ? { href: emailUrl(message) }
    : { href: whatsappUrl(message), target: '_blank', rel: 'noopener noreferrer' };
}
