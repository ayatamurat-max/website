import type { Post } from '../types';
import tr from '../i18n/rhinoplasty-simulation-3d-ai/tr';
import en from '../i18n/rhinoplasty-simulation-3d-ai/en';
import de from '../i18n/rhinoplasty-simulation-3d-ai/de';
import fr from '../i18n/rhinoplasty-simulation-3d-ai/fr';
import ru from '../i18n/rhinoplasty-simulation-3d-ai/ru';
import bg from '../i18n/rhinoplasty-simulation-3d-ai/bg';

const post: Post = {
  slug: 'rhinoplasty-simulation-3d-ai',
  date: '2027-01-22',
  cover: '/blog/rhinoplasty-simulation-3d-ai.svg',
  shareImage: '/blog/rhinoplasty-simulation-3d-ai.jpg',
  procedure: { href: '/rinoplasti', icon: 'rhinoplasty' },
  relatedSlugs: ['ai-face-rhinoplasty-consultation', 'rhinoplasty-consultation-reference-photos-breathing'],
  tool: 'on-degerlendirme',
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
