import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail, Lock, LogIn } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import {
  Card,
  CardContent,
  CardHeader,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'

const Login: React.FC = () => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('admin123')
  const [remember, setRemember] = useState(false)

  const { login, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await login({ email, password, remember })
      navigate('/')
    } catch (error) {
      // Ошибка обрабатывается в хуке useAuth
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader
          title={t('auth.loginTitle')}
          subtitle={t('auth.loginSubtitle')}
        />

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('auth.email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  className="input pl-10"
                  placeholder={t('auth.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('auth.password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  className="input pl-10"
                  placeholder={t('auth.passwordPlaceholder')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label
                htmlFor="remember"
                className="ml-2 text-sm text-gray-600 dark:text-gray-400"
              >
                {t('auth.rememberMe')}
              </label>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={isLoading}
              leftIcon={<LogIn className="w-5 h-5" />}
            >
              {t('auth.signIn')}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              {t('auth.noAccount')}{' '}
              <Link
                to="/register"
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                {t('auth.signUp')}
              </Link>
            </p>
          </div>

          <div className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-sm text-primary-800 dark:text-primary-300">
            <p className="font-medium mb-1">{t('auth.testAccounts')}:</p>
            <p>admin@example.com / admin123</p>
            <p>user@example.com / user123</p>
            <p>editor@example.com / editor123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Login