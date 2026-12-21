import type { Post } from '../types';
import tr from '../i18n/piezo-rhinoplasty/tr';
import en from '../i18n/piezo-rhinoplasty/en';
import de from '../i18n/piezo-rhinoplasty/de';
import fr from '../i18n/piezo-rhinoplasty/fr';
import ru from '../i18n/piezo-rhinoplasty/ru';
import bg from '../i18n/piezo-rhinoplasty/bg';

const post: Post = {
  slug: 'piezo-rhinoplasty',
  date: '2026-12-25',
  cover: '/blog/piezo-rhinoplasty.svg',
  shareImage: '/blog/piezo-rhinoplasty.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['rhinoplasty-recovery-timeline', 'thick-skin-rhinoplasty'],
  consent: ['rinoplasti'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
