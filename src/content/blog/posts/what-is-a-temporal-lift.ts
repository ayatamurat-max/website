import type { Post } from '../types';
import tr from '../i18n/what-is-a-temporal-lift/tr';
import en from '../i18n/what-is-a-temporal-lift/en';
import de from '../i18n/what-is-a-temporal-lift/de';
import fr from '../i18n/what-is-a-temporal-lift/fr';
import ru from '../i18n/what-is-a-temporal-lift/ru';
import bg from '../i18n/what-is-a-temporal-lift/bg';

const post: Post = {
  slug: 'what-is-a-temporal-lift',
  date: '2026-12-29',
  cover: '/blog/what-is-a-temporal-lift.svg',
  shareImage: '/blog/what-is-a-temporal-lift.jpg',
  procedure: { href: '/temporal-lift', icon: 'eyelid' },
  relatedSlugs: ['face-taping-gua-sha-face-yoga', 'preventative-botox-age'],
  consent: ['temporal-lift'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
