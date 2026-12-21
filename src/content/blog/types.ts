// Blog yazılarının veri yapısı.
// Yeni yazı eklemek için src/content/blog/posts/ klasörüne bir dosya ekleyip index.ts'e kaydetmek yeterli.

import type { ToolSlug } from '../tools/types';

/** Metinlerde [bağlantı metni](/adres) yazılabilir; https:// ile başlayan adresler kendiliğinden bağlantı olur. */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'callout'; text: string };

export type PostTranslation = {
  title: string;
  /** Google sonuçları için kısa başlık (en çok ~62 karakter); yoksa title kullanılır */
  seoTitle?: string;
  description: string;
  readMinutes: number;
  body: Block[];
};

export type Post = {
  slug: string;
  /**
   * Yayın tarihi (YYYY-MM-DD, Türkiye saati). İleri bir tarih verilirse yazı o güne kadar sitede hiç görünmez,
   * günü gelince kendiliğinden yayımlanır (sayfalar saatte bir yenilenir).
   */
  date: string;
  /**
   * Kapak görseli. Kendi fotoğrafınızla değiştirmek için fotoğrafı public/blog/ klasörüne koyup
   * buradaki yolu değiştirin (ör. '/blog/rinoplasti-ameliyathane.jpg'). En iyi oran 16:9.
   */
  cover: string;
  /** Sosyal medyada paylaşımda görünen görsel (JPG/PNG olmalı) */
  shareImage: string;
  /** Yazının sonunda yönlendirilecek işlem sayfası */
  procedure?: { href: string; icon: 'rhinoplasty' | 'septoplasty' | 'otoplasty' | 'eyelid' | 'neck' | 'medical' | 'filler' | 'meso' | 'rejuvenation' | 'surgical' };
  /** true ise yazı tarihi gelse de yayımlanmaz (doktor onayı bekleyen taslaklar) */
  draft?: boolean;
  /** "İlgili yazılar" kutusunda öne alınacak yazıların slug'ları (isteğe bağlı) */
  relatedSlugs?: string[];
  /** İlgili onam formları (Belgeler > Onam Formları adresleri); iki yönlü bağlantı kurar */
  consent?: string[];
  /** Yazının altında gösterilecek etkileşimli araç */
  tool?: ToolSlug;
  /** Instagram / Reels bağlantısı (isteğe bağlı) */
  instagramUrl?: string;
  /**
   * Bu yazının HİÇ gösterilmeyeceği diller (ör. ['tr']). Bu dillerde blog listesinde ve ana sayfada çıkmaz,
   * adresi 404 verir, hreflang ve site haritasına girmez. Fiyat içeren sağlık turizmi yazıları için kullanılır.
   */
  excludeLocales?: ('tr' | 'en' | 'de' | 'fr' | 'ru' | 'bg')[];
  /** Mevcut çeviriler. 'en' her zaman olmalı; çevirisi olmayan dillerde İngilizce gösterilir. */
  translations: { en: PostTranslation } & Partial<Record<'tr' | 'de' | 'fr' | 'ru' | 'bg', PostTranslation>>;
};
