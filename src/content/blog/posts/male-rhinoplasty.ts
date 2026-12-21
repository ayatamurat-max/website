import type { Post } from '../types';
import tr from '../i18n/male-rhinoplasty/tr';
import en from '../i18n/male-rhinoplasty/en';
import de from '../i18n/male-rhinoplasty/de';
import fr from '../i18n/male-rhinoplasty/fr';
import ru from '../i18n/male-rhinoplasty/ru';
import bg from '../i18n/male-rhinoplasty/bg';

const post: Post = {
  slug: 'male-rhinoplasty',
  date: '2027-01-15',
  cover: '/blog/male-rhinoplasty.svg',
  shareImage: '/blog/male-rhinoplasty.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['thick-skin-rhinoplasty', 'rhinoplasty-recovery-timeline'],
  consent: ['rinoplasti'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
