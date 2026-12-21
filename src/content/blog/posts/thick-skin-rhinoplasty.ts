import type { Post } from '../types';
import tr from '../i18n/thick-skin-rhinoplasty/tr';
import en from '../i18n/thick-skin-rhinoplasty/en';
import de from '../i18n/thick-skin-rhinoplasty/de';
import fr from '../i18n/thick-skin-rhinoplasty/fr';
import ru from '../i18n/thick-skin-rhinoplasty/ru';
import bg from '../i18n/thick-skin-rhinoplasty/bg';

const post: Post = {
  slug: 'thick-skin-rhinoplasty',
  date: '2027-01-08',
  cover: '/blog/thick-skin-rhinoplasty.svg',
  shareImage: '/blog/thick-skin-rhinoplasty.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['rhinoplasty-recovery-timeline', 'revision-rhinoplasty-when-and-why'],
  consent: ['rinoplasti'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
