import type { Locale } from './config';

const dictionaries: Record<Locale, () => Promise<Record<string, unknown>>> = {
  ru: () => import('./dictionaries/ru.json').then((m) => m.default),
  kk: () => import('./dictionaries/kk.json').then((m) => m.default),
};

export const getDictionary = async (locale: Locale) => {
  return dictionaries[locale]?.() ?? dictionaries.ru();
};
