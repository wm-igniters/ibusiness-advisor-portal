import { useTranslation } from 'react-i18next'
import styles from './LanguageSelector.module.css'

/** @param {{ languages: readonly { code: string, name: string }[] }} props */
export function LanguageSelector({ languages }) {
  const { t, i18n } = useTranslation('common')

  return (
    <select
      className={styles.select}
      aria-label={t('language')}
      value={i18n.resolvedLanguage}
      onChange={(event) => i18n.changeLanguage(event.target.value)}
    >
      {languages.map(({ code, name }) => (
        <option key={code} value={code} lang={code}>{name}</option>
      ))}
    </select>
  )
}
