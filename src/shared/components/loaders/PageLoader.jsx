import { useTranslation } from 'react-i18next'
import styles from './PageLoader.module.css'

export function PageLoader() {
  const { t } = useTranslation('common')
  return <p className={styles.loader} role="status">{t('loading')}</p>
}
