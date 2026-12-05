import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Menu, X, Search, Sun, Moon, Globe } from 'lucide-react'
import { NotificationBell } from '../common/NotificationBell/NotificationBell'
import { useTheme } from '../../hooks/useTheme'
import { useTranslation } from 'react-i18next'

export const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ru' ? 'en' : 'ru')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0416] text-white">
      {/* ШАПКА САЙТА */}
      <header className="sticky top-0 z-50 bg-[#0b0416]/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          
          {/* Логотип */}
          <Link to="/" className="flex items-center gap-2 z-50">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xl">
              🪐
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight">Galaxy</span>
          </Link>

          {/* Десктопное меню (скрыто на мобильных) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link to="/places" className="hover:text-white transition-colors">Мы везде</Link>
            <Link to="/articles" className="hover:text-white transition-colors">Статьи</Link>
          </nav>

          {/* Правые иконки и кнопки */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Поиск (скрыт на телефоне) */}
            <div className="hidden lg:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 w-64">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Поиск..." 
                className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-gray-500"
              />
            </div>

            <button onClick={toggleLanguage} className="hidden sm:flex items-center gap-1 text-sm font-medium hover:text-purple-400 transition-colors">
              <Globe className="w-4 h-4" />
              {i18n.language.toUpperCase()}
            </button>

            <button onClick={toggleTheme} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <NotificationBell />

            {/* Бургер-меню (только для телефонов) */}
            <button 
              className="md:hidden p-2 z-50"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Мобильное выпадающее меню */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-[#0b0416] border-b border-white/10 px-4 py-6 flex flex-col gap-4 shadow-xl">
            <Link to="/places" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Мы везде</Link>
            <Link to="/articles" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Статьи</Link>
            <div className="h-px bg-white/10 w-full my-2"></div>
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-3">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input type="text" placeholder="Поиск..." className="bg-transparent outline-none text-sm w-full text-white" />
            </div>
            <button onClick={toggleLanguage} className="flex items-center gap-2 text-lg font-medium">
              <Globe className="w-5 h-5" />
              Сменить язык ({i18n.language.toUpperCase()})
            </button>
          </div>
        )}
      </header>

      {/* ОСНОВНОЙ КОНТЕНТ СТРАНИЦ */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ПОДВАЛ (FOOTER) */}
      <footer className="border-t border-white/10 py-12 md:py-16 mt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">🪐</div>
              <span className="text-xl font-bold">Galaxy</span>
            </Link>
            <p className="text-gray-400 text-sm text-center md:text-left">Платформа для авторов и читателей</p>
            <div className="flex gap-6 text-sm text-gray-300">
              <Link to="/places" className="hover:text-white">Мы везде</Link>
              <Link to="/articles" className="hover:text-white">Статьи</Link>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 pt-8 border-t border-white/10">
            © 2024 Galaxy. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  )
}