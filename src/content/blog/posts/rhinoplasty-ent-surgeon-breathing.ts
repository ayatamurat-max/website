import type { Post } from '../types';
import en from '../i18n/rhinoplasty-ent-surgeon-breathing/en';
import de from '../i18n/rhinoplasty-ent-surgeon-breathing/de';
import fr from '../i18n/rhinoplasty-ent-surgeon-breathing/fr';
import ru from '../i18n/rhinoplasty-ent-surgeon-breathing/ru';
import bg from '../i18n/rhinoplasty-ent-surgeon-breathing/bg';

const post: Post = {
  slug: 'rhinoplasty-ent-surgeon-breathing',
  date: '2026-12-22',
  cover: '/blog/rhinoplasty-ent-surgeon-breathing.svg',
  shareImage: '/blog/rhinoplasty-ent-surgeon-breathing.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  excludeLocales: ['tr'],
  relatedSlugs: ['septoplasty-vs-rhinoplasty', 'why-one-nostril-gets-blocked', 'is-rhinoplasty-in-turkey-safe'],
  consent: ['rinoplasti', 'septoplasti'],
  tool: 'burun-anatomisi',
  translations: { en, de, fr, ru, bg },
};

export default post;
