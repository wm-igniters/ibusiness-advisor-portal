import { useTranslation } from 'react-i18next'
import { NotBuiltPage } from '@/shared/components/feedback/NotBuiltPage'

/** Main menu entry that has no feature yet. */
export function MenuItemPage({ labelKey }) {
  const { t } = useTranslation('common')
  return <NotBuiltPage title={t(labelKey)} />
}
