import { useTranslation } from 'react-i18next'
import { createFormatters } from '../utils/format'

/** Dates, numbers and money in the chosen language. */
export function useFormatters() {
  const { t, i18n } = useTranslation('common')
  return createFormatters(i18n.resolvedLanguage ?? i18n.language, { today: t('today') })
}
