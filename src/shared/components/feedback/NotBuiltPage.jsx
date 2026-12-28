import { useTranslation } from 'react-i18next'
import { MessagePage } from './MessagePage'

/** Stands in for a page that has a menu item but no content yet. */
export function NotBuiltPage({ title }) {
  const { t } = useTranslation('common')
  return <MessagePage title={title} message={t('notBuilt')} />
}
