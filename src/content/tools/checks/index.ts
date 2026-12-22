import type { ChecksStrings } from './types';
import tr from './tr';
import en from './en';
import de from './de';
import fr from './fr';
import ru from './ru';
import bg from './bg';

const ALL: Record<string, ChecksStrings> = { tr, en, de, fr, ru, bg };

export function checkStrings(locale: string): ChecksStrings {
  return ALL[locale] ?? en;
}
