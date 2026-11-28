export const SUPPORTED_LANGUAGES = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺', shortName: 'RU' },
  { code: 'en', name: 'English', flag: '🇬🇧', shortName: 'EN' },
] as const

export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code']

export const DEFAULT_LANGUAGE: SupportedLanguageCode = 'ru'

export const isSupportedLanguage = (
  code: string
): code is SupportedLanguageCode =>
  SUPPORTED_LANGUAGES.some((l) => l.code === code)

export const getLanguageByCode = (code: string) =>
  SUPPORTED_LANGUAGES.find((l) => l.code === code)
