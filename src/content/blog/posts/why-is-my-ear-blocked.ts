import type { Post } from '../types';
import tr from '../i18n/why-is-my-ear-blocked/tr';
import en from '../i18n/why-is-my-ear-blocked/en';
import de from '../i18n/why-is-my-ear-blocked/de';
import fr from '../i18n/why-is-my-ear-blocked/fr';
import ru from '../i18n/why-is-my-ear-blocked/ru';
import bg from '../i18n/why-is-my-ear-blocked/bg';

const post: Post = {
  slug: 'why-is-my-ear-blocked',
  date: '2027-01-26',
  cover: '/blog/why-is-my-ear-blocked.svg',
  shareImage: '/blog/why-is-my-ear-blocked.jpg',
  tool: 'kulak-testi',
  relatedSlugs: ['sudden-hearing-loss', 'earwax-cotton-swabs'],
  consent: ['ventilasyon-tupu-miringotomi'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
