import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Search,
  X,
  FileText,
  Tag,
  Loader2,
  ArrowRight,
  Command,
} from 'lucide-react'
import { useGlobalSearch } from '../../../hooks/useGlobalSearch'

export const GlobalSearch: React.FC = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const { query, setQuery, results, isLoading, clear } = useGlobalSearch()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape' && isOpen) {
        close()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const close = () => {
    setIsOpen(false)
    clear()
  }

  const handleNavigate = (path: string) => {
    navigate(path)
    close()
  }

  const hasResults =
    results.articles.length > 0 ||
    results.authors.length > 0 ||
    results.tags.length > 0

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center space-x-2 px-3 py-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
        title={t('nav.search')}
      >
        <Search className="w-4 h-4" />
        <span>{t('nav.search')}</span>
        <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">
          <Command className="w-3 h-3" />K
        </kbd>
      </button>

      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        aria-label={t('nav.search')}
      >
        <Search className="w-5 h-5" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
          onClick={close}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 text-base"
              />
              {isLoading && (
                <Loader2 className="w-5 h-5 text-primary-600 animate-spin flex-shrink-0" />
              )}
              {query && !isLoading && (
                <button
                  onClick={clear}
                  className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {!query.trim() && (
                <div className="p-6 text-center">
                  <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 mb-1">
                    {t('search.startTyping')}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {t('search.searchHint')}
                  </p>
                </div>
              )}

              {query.trim() && !isLoading && !hasResults && (
                <div className="p-6 text-center">
                  <p className="text-gray-500 dark:text-gray-400">
                    {t('search.nothingFound')}{' '}
                    <span className="font-medium">"{query}"</span>
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                    {t('search.tryChange')}
                  </p>
                </div>
              )}

              {results.articles.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('search.articles')} ({results.articles.length})
                  </div>
                  {results.articles.map((article) => (
                    <button
                      key={article.id}
                      onClick={() =>
                        handleNavigate(`/articles/${article.id}`)
                      }
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors text-left group"
                    >
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {article.imageUrl ? (
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {article.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {article.category} · {article.author.name}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              )}

              {results.authors.length > 0 && (
                <div className="p-2 border-t border-gray-100 dark:border-gray-700/50">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('search.authors')} ({results.authors.length})
                  </div>
                  {results.authors.map((author) => (
                    <button
                      key={author.id}
                      onClick={() => handleNavigate(`/authors/${author.id}`)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors text-left group"
                    >
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {author.avatar ? (
                          <img
                            src={author.avatar}
                            alt={author.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                            {author.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {author.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {author.bio || author.email}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              )}

              {results.tags.length > 0 && (
                <div className="p-2 border-t border-gray-100 dark:border-gray-700/50">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {t('search.tags')}
                  </div>
                  <div className="flex flex-wrap gap-2 px-3 py-2">
                    {results.tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() =>
                          handleNavigate(`/articles?tag=${tag}`)
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-primary-100 hover:text-primary-700 dark:hover:bg-primary-900/30 dark:hover:text-primary-300 transition-colors"
                      >
                        <Tag className="w-3 h-3" />
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline">
                  <kbd className="px-1.5 py-0.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">
                    ↑↓
                  </kbd>{' '}
                  {t('search.navigate')}
                </span>
                <span className="hidden sm:inline">
                  <kbd className="px-1.5 py-0.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">
                    Enter
                  </kbd>{' '}
                  {t('search.select')}
                </span>
              </div>
              <span>
                {t('search.found')}: {results.total}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}