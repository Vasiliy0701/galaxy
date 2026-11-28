import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, AlertCircle } from 'lucide-react'
import {
  Card,
  CardContent,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'

const NotFound: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Card className="max-w-md w-full">
        <CardContent className="text-center py-12">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
          </div>

          <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
            {t('notFound.title')}
          </h1>

          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
            {t('notFound.subtitle')}
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {t('notFound.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button leftIcon={<Home className="w-5 h-5" />}>
                {t('notFound.goHome')}
              </Button>
            </Link>

            <Button variant="outline" onClick={() => window.history.back()}>
              ← {t('notFound.goBack')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default NotFound