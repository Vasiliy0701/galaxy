import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'
import { ThemeToggle } from '../common/ThemeToggle/ThemeToggle'
import { GlobalSearch } from '../common/GlobalSearch/GlobalSearch'
import { LanguageSwitcher } from '../common/LanguageSwitcher/LanguageSwitcher'

export const Layout: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700 transition-colors">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Логотип */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-white text-lg">🎨</span>
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                {t('app.name')}
              </span>
            </Link>

            {/* Навигация */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                to="/everywhere"
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center space-x-1 font-medium"
              >
                <MapPin className="w-4 h-4" />
                <span>Мы везде</span>
              </Link>
              <Link
                to="/articles"
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {t('nav.articles')}
              </Link>
            </nav>

            {/* Правый блок (только поиск, язык и тема) */}
            <div className="flex items-center space-x-2">
              <GlobalSearch />
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Подвал */}
      <footer className="bg-gray-800 dark:bg-gray-950 text-white py-8 transition-colors">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white">🎨</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{t('app.name')}</h3>
                <p className="text-gray-400 text-sm">
                  {t('footer.platform')}
                </p>
              </div>
            </div>
            <div className="flex space-x-6">
              <Link
                to="/everywhere"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Мы везде
              </Link>
              <Link
                to="/articles"
                className="text-gray-400 hover:text-white transition-colors"
              >
                {t('nav.articles')}
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
            <p>
              © 2024 {t('app.name')}. {t('footer.rights')}.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}