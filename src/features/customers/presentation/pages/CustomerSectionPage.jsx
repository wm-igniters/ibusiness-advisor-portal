import { useTranslation } from 'react-i18next'
import { NotBuiltPage } from '@/shared/components/feedback/NotBuiltPage'

/** Side menu entry that has no page of its own yet. */
export function CustomerSectionPage({ labelKey }) {
  const { t } = useTranslation('customers')
  return <NotBuiltPage title={t(labelKey)} />
}
