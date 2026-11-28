import 'react-i18next'
import type ru from './locales/ru/common.json'

declare module 'react-i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    resources: {
      common: typeof ru
    }
  }
}
