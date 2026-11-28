import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Users,
  UserMinus,
  Newspaper,
  Heart,
  Eye,
  MessageSquare,
} from 'lucide-react'
import { useSubscriptions } from '../../hooks/useSubscriptions'
import {
  Card,
  CardContent,
  CardHeader,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'

const Subscriptions: React.FC = () => {
  const { t } = useTranslation()
  const { authors, articles, isLoading, count, unsubscribe, clearAll } =
    useSubscriptions()

  const handleUnsubscribe = (authorId: string, authorName: string) => {
    if (confirm(`${t('subscriptions.unsubscribe')} ${authorName}?`)) {
      unsubscribe(authorId)
    }
  }

  const handleClearAll = () => {
    if (confirm(t('subscriptions.unsubscribeAll') + '?')) {
      clearAll()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 flex items-center space-x-2">
            <Users className="w-8 h-8 text-primary-600" />
            <span>{t('subscriptions.title')}</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {count > 0
              ? `${t('subscriptions.subtitle')} ${count} ${t('subscriptions.authors')}`
              : t('subscriptions.empty')}
          </p>
        </div>

        {count > 0 && (
          <Button
            variant="danger"
            size="sm"
            onClick={handleClearAll}
            leftIcon={<UserMinus className="w-4 h-4" />}
          >
            {t('subscriptions.unsubscribeAll')}
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader size="lg" />
        </div>
      ) : count === 0 ? (
        <Card>
          <CardContent className="text-center py-16">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              {t('subscriptions.empty')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('subscriptions.emptyHint')}
            </p>
            <Link to="/articles">
              <Button>{t('subscriptions.findAuthors')}</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader
              title={`${t('subscriptions.authorsCount')} (${authors.length})`}
              subtitle={t('subscriptions.subscribedTo')}
            />
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {authors.map((author) => (
                  <div
                    key={author.id}
                    className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-500 transition-colors"
                  >
                    <Link
                      to={`/authors/${author.id}`}
                      className="flex-shrink-0"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                        {author.avatar ? (
                          <img
                            src={author.avatar}
                            alt={author.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-lg font-bold text-primary-600 dark:text-primary-300">
                            {author.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>
                    </Link>

                    <Link
                      to={`/authors/${author.id}`}
                      className="flex-1 min-w-0"
                    >
                      <p className="font-medium text-sm text-gray-900 dark:text-white truncate hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        {author.name}
                      </p>
                      {author.bio && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {author.bio}
                        </p>
                      )}
                    </Link>

                    <button
                      onClick={() =>
                        handleUnsubscribe(author.id, author.name)
                      }
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-shrink-0"
                      title={t('subscriptions.unsubscribe')}
                    >
                      <UserMinus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title={`${t('subscriptions.feed')} (${articles.length})`}
              subtitle={t('subscriptions.freshPublications')}
            />
            <CardContent>
              {articles.length === 0 ? (
                <div className="text-center py-12">
                  <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('subscriptions.noArticles')}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {articles.slice(0, 10).map((article) => (
                    <Link
                      key={article.id}
                      to={`/articles/${article.id}`}
                      className="block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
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
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="badge badge-primary text-xs">
                              {article.category}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {article.author.name}
                            </span>
                          </div>

                          <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-1">
                            {article.title}
                          </h3>

                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                            {article.description}
                          </p>

                          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center space-x-1">
                              <Heart className="w-3.5 h-3.5" />
                              {article.likes}
                            </span>
                            <span className="flex items-center space-x-1">
                              <Eye className="w-3.5 h-3.5" />
                              {article.views}
                            </span>
                            <span className="flex items-center space-x-1">
                              <MessageSquare className="w-3.5 h-3.5" />
                              {article.commentsCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

export default Subscriptions