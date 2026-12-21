import type { Post } from '../types';
import tr from '../i18n/preservation-vs-structural-rhinoplasty/tr';
import en from '../i18n/preservation-vs-structural-rhinoplasty/en';
import de from '../i18n/preservation-vs-structural-rhinoplasty/de';
import fr from '../i18n/preservation-vs-structural-rhinoplasty/fr';
import ru from '../i18n/preservation-vs-structural-rhinoplasty/ru';
import bg from '../i18n/preservation-vs-structural-rhinoplasty/bg';

const post: Post = {
  slug: 'preservation-vs-structural-rhinoplasty',
  date: '2027-02-05',
  draft: true, // Dr. Ayata onaylayınca bu satırı silin
  cover: '/blog/preservation-vs-structural-rhinoplasty.svg',
  shareImage: '/blog/preservation-vs-structural-rhinoplasty.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['piezo-rhinoplasty', 'thick-skin-rhinoplasty'],
  consent: ['rinoplasti'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
