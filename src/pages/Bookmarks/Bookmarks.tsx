import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Bookmark, Trash2, Newspaper, Heart, Eye, User } from 'lucide-react'
import { useBookmarks } from '../../hooks/useBookmarks'
import {
  Card,
  CardContent,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'

const Bookmarks: React.FC = () => {
  const { t } = useTranslation()
  const { articles, isLoading, removeBookmark, clearBookmarks, count } =
    useBookmarks()

  const handleClearAll = () => {
    if (confirm(t('bookmarks.clearAll') + '?')) {
      clearBookmarks()
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 flex items-center space-x-2">
            <Bookmark className="w-8 h-8 text-primary-600" />
            <span>{t('bookmarks.title')}</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {count > 0
              ? `${t('bookmarks.subtitle')} ${count} ${t('bookmarks.articles')}`
              : t('bookmarks.empty')}
          </p>
        </div>

        {count > 0 && (
          <Button
            variant="danger"
            size="sm"
            onClick={handleClearAll}
            leftIcon={<Trash2 className="w-4 h-4" />}
          >
            {t('bookmarks.clearAll')}
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader size="lg" />
        </div>
      ) : articles.length === 0 ? (
        <Card>
          <CardContent className="text-center py-16">
            <Bookmark className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              {t('bookmarks.empty')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('bookmarks.emptyHint')}
            </p>
            <Link to="/articles">
              <Button>{t('bookmarks.goToArticles')}</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {articles.map((article) => (
            <Card key={article.id} hover>
              <div className="flex gap-4">
                <Link
                  to={`/articles/${article.id}`}
                  className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden"
                >
                  {article.imageUrl ? (
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Newspaper className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="badge badge-primary text-xs">
                      {article.category}
                    </span>
                    <button
                      onClick={() => removeBookmark(article.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title={t('bookmarks.remove')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <Link to={`/articles/${article.id}`}>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 dark:text-white dark:hover:text-primary-400 transition-colors">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {article.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{article.author.name}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-0.5">
                        <Heart className="w-3.5 h-3.5" />
                        {article.likes}
                      </span>
                      <span className="flex items-center space-x-0.5">
                        <Eye className="w-3.5 h-3.5" />
                        {article.views}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Bookmarks