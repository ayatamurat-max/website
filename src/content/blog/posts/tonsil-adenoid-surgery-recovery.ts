import type { Post } from '../types';
import tr from '../i18n/tonsil-adenoid-surgery-recovery/tr';
import en from '../i18n/tonsil-adenoid-surgery-recovery/en';
import de from '../i18n/tonsil-adenoid-surgery-recovery/de';
import fr from '../i18n/tonsil-adenoid-surgery-recovery/fr';
import ru from '../i18n/tonsil-adenoid-surgery-recovery/ru';
import bg from '../i18n/tonsil-adenoid-surgery-recovery/bg';

const post: Post = {
  slug: 'tonsil-adenoid-surgery-recovery',
  date: '2027-01-05',
  cover: '/blog/tonsil-adenoid-surgery-recovery.svg',
  shareImage: '/blog/tonsil-adenoid-surgery-recovery.jpg',
  relatedSlugs: ['sleeping-with-mouth-open', 'does-cold-weather-make-you-sick'],
  consent: ['tonsillektomi', 'adenoidektomi'],
  translations: { tr, en, de, fr, ru, bg },
};

export default post;
