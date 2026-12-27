import { en, sk } from '~/i18n/messages/dev'

export function useDevText() {
  const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
  return (key: keyof typeof en) => t(key)
}
