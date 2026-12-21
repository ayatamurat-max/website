import type { Post } from '../types';
import tr from '../i18n/sleeping-with-mouth-open/tr';
import en from '../i18n/sleeping-with-mouth-open/en';
import de from '../i18n/sleeping-with-mouth-open/de';
import fr from '../i18n/sleeping-with-mouth-open/fr';
import ru from '../i18n/sleeping-with-mouth-open/ru';
import bg from '../i18n/sleeping-with-mouth-open/bg';

const post: Post = {
  slug: 'sleeping-with-mouth-open',
  date: '2027-01-29',
  cover: '/blog/sleeping-with-mouth-open.svg',
  shareImage: '/blog/sleeping-with-mouth-open.jpg',
  procedure: { href: '/septoplasti', icon: 'septoplasty' },
  relatedSlugs: ['mouth-taping-sleep', 'does-a-deviated-septum-need-surgery', 'nasal-spray-addiction'],
  consent: ['septoplasti'],
  tool: 'nefes-testi',
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
