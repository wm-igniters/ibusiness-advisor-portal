import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { browserStorage } from '@/infrastructure/storage/browser-storage'
import enApplications from './resources/en/applications.json'
import enCommon from './resources/en/common.json'
import enCustomers from './resources/en/customers.json'

const STORAGE_KEY = 'language'

/** Names are shown in their own language, so they are not translated. */
export const LANGUAGES = Object.freeze([
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
])

// English ships with the app as the fallback; other languages load when chosen.
const loaders = import.meta.glob(['./resources/*/*.json', '!./resources/en/*.json'], {
  import: 'default',
})

const lazyResources = {
  type: 'backend',
  read(language, namespace, callback) {
    const load = loaders[`./resources/${language}/${namespace}.json`]
    if (!load) return callback(new Error(`No ${language} translations for ${namespace}`), null)
    load().then((resources) => callback(null, resources), (error) => callback(error, null))
  },
}

function applyToDocument(language) {
  document.documentElement.lang = language
  document.documentElement.dir = i18n.dir(language)
}

/** @param {{ defaultLanguage: string }} options */
export function initI18n({ defaultLanguage }) {
  const stored = browserStorage.get(STORAGE_KEY)
  const language = LANGUAGES.some(({ code }) => code === stored) ? stored : defaultLanguage

  i18n.on('languageChanged', (next) => {
    applyToDocument(next)
    browserStorage.set(STORAGE_KEY, next)
  })

  return i18n
    .use(lazyResources)
    .use(initReactI18next)
    .init({
      resources: {
        en: { common: enCommon, customers: enCustomers, applications: enApplications },
      },
      partialBundledLanguages: true,
      ns: ['common', 'customers', 'applications'],
      defaultNS: 'common',
      lng: language,
      fallbackLng: defaultLanguage,
      supportedLngs: LANGUAGES.map(({ code }) => code),
      interpolation: { escapeValue: false },
    })
}

export default i18n
