export const DEFAULT_LOCALE = 'id'
export const SOURCE_LANGUAGE = 'id'
export const GOOGTRANS_COOKIE = 'googtrans'

type LocaleConfig = {
  /** Region or language name shown in the switcher. */
  label: string
  /** Google Translate target language code. */
  language: string
}

export const LOCALES = {
  id: { label: 'Indonesia', language: 'id' },
  en: { label: 'English', language: 'en' },
  zh: { label: '中文', language: 'zh-CN' },
  th: { label: 'Thailand', language: 'th' },
  my: { label: 'Malaysia', language: 'ms' },
  vn: { label: 'Vietnam', language: 'vi' },
  kh: { label: 'Kamboja', language: 'km' },
  ar: { label: 'Argentina', language: 'es' },
  br: { label: 'Brasil', language: 'pt' },
  pe: { label: 'Peru', language: 'es' },
  co: { label: 'Kolombia', language: 'es' },
  cl: { label: 'Chili', language: 'es' },
  ve: { label: 'Venezuela', language: 'es' },
  bo: { label: 'Bolivia', language: 'es' },
  mx: { label: 'Meksiko', language: 'es' },
  eg: { label: 'Mesir', language: 'ar' },
  sn: { label: 'Senegal', language: 'fr' },
  ke: { label: 'Kenya', language: 'sw' },
  zm: { label: 'Zambia', language: 'en' },
  cm: { label: 'Kamerun', language: 'fr' },
  ug: { label: 'Uganda', language: 'en' },
  rw: { label: 'Rwanda', language: 'rw' },
  bh: { label: 'Bahrain', language: 'ar' },
  jo: { label: 'Yordania', language: 'ar' },
  sa: { label: 'Arab Saudi', language: 'ar' },
  sy: { label: 'Suriah', language: 'ar' },
  ae: { label: 'UEA', language: 'ar' },
  in: { label: 'India', language: 'hi' },
  pk: { label: 'Pakistan', language: 'ur' },
  bd: { label: 'Bangladesh', language: 'bn' },
  tr: { label: 'Turki', language: 'tr' },
  az: { label: 'Azerbaijan', language: 'az' },
  kr: { label: 'Korea', language: 'ko' },
  mn: { label: 'Mongolia', language: 'mn' },
  au: { label: 'Australia', language: 'en' },
} as const satisfies Record<string, LocaleConfig>

export type Locale = keyof typeof LOCALES

export const LOCALE_CODES = Object.keys(LOCALES) as Locale[]

/** Each target language written in its own script, shown beneath the region name. */
export const NATIVE_LANGUAGE_NAMES: Record<string, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  'zh-CN': '简体中文',
  th: 'ภาษาไทย',
  ms: 'Bahasa Melayu',
  vi: 'Tiếng Việt',
  km: 'ភាសាខ្មែរ',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
  fr: 'Français',
  sw: 'Kiswahili',
  rw: 'Ikinyarwanda',
  hi: 'हिन्दी',
  ur: 'اردو',
  bn: 'বাংলা',
  tr: 'Türkçe',
  az: 'Azərbaycan dili',
  ko: '한국어',
  mn: 'Монгол хэл',
}

export const LOCALE_REGIONS: { name: string; locales: Locale[] }[] = [
  { name: 'Global', locales: ['id', 'en', 'zh'] },
  { name: 'Asia Pasifik', locales: ['au', 'in', 'kh', 'kr', 'my', 'mn', 'bd', 'pk', 'th', 'vn'] },
  { name: 'Timur Tengah & Afrika Utara', locales: ['bh', 'ae', 'sa', 'az', 'eg', 'sy', 'tr', 'jo'] },
  { name: 'Afrika', locales: ['cm', 'ke', 'rw', 'sn', 'ug', 'zm'] },
  { name: 'Amerika Latin', locales: ['ar', 'bo', 'br', 'cl', 'co', 'mx', 'pe', 've'] },
]

const FLAG_OVERRIDES: Partial<Record<Locale, string>> = { en: 'gb', zh: 'cn' }

/** ISO country code used for the locale's flag (most locale codes already are one). */
export function getFlagCode(locale: Locale): string {
  return FLAG_OVERRIDES[locale] ?? locale
}

export function getNativeLanguageName(locale: Locale): string {
  const language: string = LOCALES[locale].language
  return NATIVE_LANGUAGE_NAMES[language] ?? language
}

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && Object.hasOwn(LOCALES, value)
}

/** Google Translate target language, or null when the page should stay in Indonesian. */
export function getTranslateTarget(locale: Locale): string | null {
  const language: string = LOCALES[locale].language
  return language === SOURCE_LANGUAGE ? null : language
}

/** Splits a pathname into its explicit locale prefix (if any) and the remaining route. */
export function splitLocalePath(pathname: string): { prefix: Locale | null; rest: string } {
  const [, first, ...remaining] = pathname.split('/')
  if (isLocale(first)) {
    const rest = `/${remaining.join('/')}`.replace(/\/+$/, '')
    return { prefix: first, rest: rest || '/' }
  }
  return { prefix: null, rest: pathname || '/' }
}

/** Prefixes an internal href with the given locale while keeping hashes and queries intact. */
export function localizeHref(href: string, prefix: Locale | null): string {
  if (!prefix || !href.startsWith('/') || href.startsWith('//')) return href
  if (href === '/') return `/${prefix}`
  if (href.startsWith('/#') || href.startsWith('/?')) return `/${prefix}${href.slice(1)}`
  return `/${prefix}${href}`
}
