import type { Post } from '../types';
import en from '../i18n/getting-to-kirklareli-for-rhinoplasty/en';
import de from '../i18n/getting-to-kirklareli-for-rhinoplasty/de';
import fr from '../i18n/getting-to-kirklareli-for-rhinoplasty/fr';
import ru from '../i18n/getting-to-kirklareli-for-rhinoplasty/ru';
import bg from '../i18n/getting-to-kirklareli-for-rhinoplasty/bg';

const post: Post = {
  slug: 'getting-to-kirklareli-for-rhinoplasty',
  date: '2026-12-22',
  cover: '/blog/getting-to-kirklareli-for-rhinoplasty.svg',
  shareImage: '/blog/getting-to-kirklareli-for-rhinoplasty.jpg',
  procedure: { href: '/international-patients', icon: 'rhinoplasty' },
  excludeLocales: ['tr'],
  relatedSlugs: ['rhinoplasty-abroad-stay-travel-follow-up', 'rhinoplasty-cost-turkey', 'is-rhinoplasty-in-turkey-safe'],
  tool: 'seyahat-planlayici',
  translations: { en, de, fr, ru, bg },
};

export default post;
