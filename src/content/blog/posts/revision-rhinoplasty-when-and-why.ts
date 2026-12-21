import type { Post } from '../types';
import tr from '../i18n/revision-rhinoplasty-when-and-why/tr';
import en from '../i18n/revision-rhinoplasty-when-and-why/en';
import de from '../i18n/revision-rhinoplasty-when-and-why/de';
import fr from '../i18n/revision-rhinoplasty-when-and-why/fr';
import ru from '../i18n/revision-rhinoplasty-when-and-why/ru';
import bg from '../i18n/revision-rhinoplasty-when-and-why/bg';

const post: Post = {
  slug: 'revision-rhinoplasty-when-and-why',
  date: '2027-01-01',
  cover: '/blog/revision-rhinoplasty-when-and-why.svg',
  shareImage: '/blog/revision-rhinoplasty-when-and-why.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['rhinoplasty-recovery-timeline', 'thick-skin-rhinoplasty'],
  consent: ['rinoplasti'],
  tool: 'on-degerlendirme',
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
