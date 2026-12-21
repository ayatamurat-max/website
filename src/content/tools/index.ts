import type { ToolStrings } from './types';
import tr from './tr';
import en from './en';
import de from './de';
import fr from './fr';
import ru from './ru';
import bg from './bg';

const ALL: Record<string, ToolStrings> = { tr, en, de, fr, ru, bg };

export function toolStrings(locale: string): ToolStrings {
  return ALL[locale] ?? en;
}
