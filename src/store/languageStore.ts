import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import i18n from '../i18n'
import { LanguageCode } from '../i18n/config'

interface LanguageState {
  language: LanguageCode
  setLanguage: (lang: LanguageCode) => void
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: (i18n.language as LanguageCode) || 'ru',

      setLanguage: (lang) => {
        i18n.changeLanguage(lang)
        set({ language: lang })
      },
    }),
    {
      name: 'galaxy-language-store',
      onRehydrateStorage: () => (state) => {
        if (state?.language && i18n.language !== state.language) {
          i18n.changeLanguage(state.language)
        }
      },
    }
  )
)