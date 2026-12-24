import type { CrystalStrings } from './types';
import tr from './tr';
import en from './en';
import de from './de';
import fr from './fr';
import ru from './ru';
import bg from './bg';

const ALL: Record<string, CrystalStrings> = { tr, en, de, fr, ru, bg };

export function crystalStrings(locale: string): CrystalStrings {
  return ALL[locale] ?? en;
}
