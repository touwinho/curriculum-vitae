import { useTranslation } from 'react-i18next'

const Secret = () => {
  const { t } = useTranslation()
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl mb-4">{t('secret.title')}</h1>
      <p>{t('secret.content')}</p>
    </div>
  )
}

export default Secret
