/**
 * Única fuente de verdad de los idiomas de la web.
 *
 * Para añadir un idioma nuevo:
 * 1. Añádelo a `localeList` (con sus metadatos y `fallback`).
 * 2. Añade sus textos en `src/i18n/ui.ts`, `src/data/homeFaqs.ts`, `src/data/localLandings.ts`,
 *    `src/components/Testimonials.astro`, `src/pages/[lang]/*.astro` y las colecciones MDX.
 * Si falta algún texto, página o ficha, TypeScript (`astro check`) o el build fallarán indicando qué falta.
 */
export const localeList = [
  {
    code: 'es',
    name: 'Español',
    shortLabel: 'ES',
    flag: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    intlLocale: 'es-ES',
    mapsLang: 'es',
    mapsRegion: 'es',
    fallback: [] as readonly string[],
    servicesCollection: 'services',
    trabajosCollection: 'trabajos',
  },
  {
    code: 'en',
    name: 'English',
    shortLabel: 'EN',
    flag: 'gb',
    hreflang: 'en',
    ogLocale: 'en_GB',
    intlLocale: 'en-GB',
    mapsLang: 'en',
    mapsRegion: 'gb',
    fallback: [] as readonly string[],
    servicesCollection: 'services-en',
    trabajosCollection: 'trabajos-en',
  },
  {
    code: 'ru',
    name: 'Русский',
    shortLabel: 'RU',
    flag: 'ru',
    hreflang: 'ru',
    ogLocale: 'ru_RU',
    intlLocale: 'ru-RU',
    mapsLang: 'ru',
    mapsRegion: 'ru',
    fallback: [] as readonly string[],
    servicesCollection: 'services-ru',
    trabajosCollection: 'trabajos-ru',
  },
  {
    code: 'nl',
    name: 'Nederlands',
    shortLabel: 'NL',
    flag: 'nl',
    hreflang: 'nl',
    ogLocale: 'nl_NL',
    intlLocale: 'nl-NL',
    mapsLang: 'nl',
    mapsRegion: 'nl',
    fallback: ['en'] as readonly string[],
    servicesCollection: 'services-nl',
    trabajosCollection: 'trabajos-nl',
  },
  {
    code: 'de',
    name: 'Deutsch',
    shortLabel: 'DE',
    flag: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    intlLocale: 'de-DE',
    mapsLang: 'de',
    mapsRegion: 'de',
    fallback: ['en'] as readonly string[],
    servicesCollection: 'services-de',
    trabajosCollection: 'trabajos-de',
  },
  {
    code: 'no',
    name: 'Norsk',
    shortLabel: 'NO',
    flag: 'no',
    hreflang: 'no',
    ogLocale: 'nb_NO',
    intlLocale: 'nb-NO',
    mapsLang: 'no',
    mapsRegion: 'no',
    fallback: ['en'] as readonly string[],
    servicesCollection: 'services-no',
    trabajosCollection: 'trabajos-no',
  },
] as const;

export type LocaleConfig = (typeof localeList)[number];
export type Language = LocaleConfig['code'];
export type LocalizedLanguage = Exclude<Language, typeof defaultLang>;
export type ServicesCollection = LocaleConfig['servicesCollection'];
export type TrabajosCollection = LocaleConfig['trabajosCollection'];

export const defaultLang = 'es' as const;
export const locales: Language[] = localeList.map(l => l.code);
export const localizedLocales = localeList.filter(
  (l): l is Exclude<LocaleConfig, { code: typeof defaultLang }> => l.code !== defaultLang
);

export const localizedStaticPaths = localizedLocales.map(l => ({
  params: { lang: l.code },
}));

export const localeByCode: Record<Language, LocaleConfig> = Object.fromEntries(
  localeList.map(l => [l.code, l])
) as Record<Language, LocaleConfig>;

export function getLocaleConfig(code: string): LocaleConfig {
  const cfg = (localeByCode as Record<string, LocaleConfig | undefined>)[code];
  if (!cfg) {
    throw new Error(`Unknown locale "${code}". Add it to src/i18n/locales.ts.`);
  }
  return cfg;
}

export function getUrlPrefix(lang: Language): string {
  return lang === defaultLang ? '' : `/${lang}`;
}

export function getLocalePath(lang: Language, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${getUrlPrefix(lang)}${normalized}`;
}

export function stripLocalePrefix(pathname: string): string {
  const codes = localizedLocales.map(l => l.code).join('|');
  if (!codes) return pathname || '/';
  return pathname.replace(new RegExp(`^/(${codes})(?=/|$)`), '') || '/';
}

export function getRedirectFallbacks(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const locale of localizedLocales) {
    if (locale.fallback.length > 0) {
      out[locale.code] = [...locale.fallback];
    }
  }
  return out;
}

export function assertSameSlugs(
  lang: Language,
  kind: 'services' | 'trabajos',
  expectedSlugs: string[],
  actualSlugs: string[],
): void {
  const expected = new Set(expectedSlugs);
  const actual = new Set(actualSlugs);
  const missing = [...expected].filter(s => !actual.has(s)).sort();
  const extra = [...actual].filter(s => !expected.has(s)).sort();
  if (missing.length > 0 || extra.length > 0) {
    const parts: string[] = [];
    if (missing.length > 0) parts.push(`missing: ${missing.join(', ')}`);
    if (extra.length > 0) parts.push(`unexpected: ${extra.join(', ')}`);
    throw new Error(
      `Locale "${lang}" (${kind} collection "${getLocaleConfig(lang)[kind === 'services' ? 'servicesCollection' : 'trabajosCollection']}") is out of sync with "${defaultLang}": ${parts.join('; ')}`
    );
  }
}

export function getRequiredLocaleText<T>(
  map: Record<LocalizedLanguage, T>,
  lang: LocalizedLanguage,
  context: string,
): T {
  const value = map[lang];
  if (value === undefined) {
    throw new Error(`Missing translation for locale "${lang}" in ${context}.`);
  }
  return value;
}
