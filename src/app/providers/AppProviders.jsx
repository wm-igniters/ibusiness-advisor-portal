import { I18nextProvider } from 'react-i18next'
import { DependenciesContext } from '@/shared/hooks/useDependencies'
import { AuthProvider } from './AuthProvider'
import { QueryProvider } from './QueryProvider'

export function AppProviders({ dependencies, i18n, children }) {
  return (
    <I18nextProvider i18n={i18n}>
      <DependenciesContext value={dependencies}>
        <QueryProvider>
          <AuthProvider>{children}</AuthProvider>
        </QueryProvider>
      </DependenciesContext>
    </I18nextProvider>
  )
}
