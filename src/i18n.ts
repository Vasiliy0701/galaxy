import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ru from './locales/ru/common.json'
import en from './locales/en/common.json'

const savedLang =
  (typeof localStorage !== 'undefined' && localStorage.getItem('app-lang')) ||
  'ru'

i18n.use(initReactI18next).init({
  resources: {
    ru: { common: ru },
    en: { common: en },
  },
  lng: savedLang,
  fallbackLng: 'ru',
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
})

i18n.on('languageChanged', (lng) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('app-lang', lng)
  }
})

export default i18n