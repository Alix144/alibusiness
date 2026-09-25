export type Locale = 'en' | 'ar';

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  ar: () => import('@/dictionaries/ar.json').then((module) => module.default),
};

export async function getDictionary(locale: Locale) {
  if (locale === 'ar') {
    return dictionaries.ar();
  }
  return dictionaries.en();
}
