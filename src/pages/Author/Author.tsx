import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  User as UserIcon,
  Mail,
  Calendar,
  ArrowLeft,
  FileText,
  Eye,
  Heart,
  MessageSquare,
  Newspaper,
  MapPin,
  Globe,
  Github,
  Twitter,
} from 'lucide-react'
import { userApi, UserStats } from '../../api/users'
import { User, Article } from '../../types'
import {
  Card,
  CardContent,
  CardHeader,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'
import { SubscribeButton } from '../../components/common/SubscribeButton/SubscribeButton'

const Author: React.FC = () => {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [author, setAuthor] = useState<User | null>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const [stats, setStats] = useState<UserStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loadAuthor = async () => {
      if (!id) return
      setIsLoading(true)
      setNotFound(false)

      try {
        const [authorData, statsData, articlesData] = await Promise.all([
          userApi.getUserById(id),
          userApi.getUserStats(id),
          userApi.getUserArticles(id),
        ])
        setAuthor(authorData)
        setStats(statsData)
        setArticles(articlesData)
      } catch (err) {
        setNotFound(true)
      } finally {
        setIsLoading(false)
      }
    }
    loadAuthor()
  }, [id])

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader size="xl" />
      </div>
    )
  }

  if (notFound || !author) {
    return (
      <Card>
        <CardContent className="text-center py-16">
          <UserIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('author.notFound')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t('author.deleted')}
          </p>
          <Button
            onClick={() => navigate(-1)}
            leftIcon={<ArrowLeft className="w-5 h-5" />}
          >
            {t('author.back')}
          </Button>
        </CardContent>
      </Card>
    )
  }

  const roleLabels: Record<string, string> = {
    admin: t('profile.admin'),
    editor: t('profile.editor'),
    user: t('profile.user'),
  }

  const roleBadgeColors: Record<string, string> = {
    admin: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    editor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    user: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Button
        variant="outline"
        size="sm"
        onClick={() => navigate(-1)}
        leftIcon={<ArrowLeft className="w-4 h-4" />}
      >
        {t('author.back')}
      </Button>

      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0 ring-4 ring-white dark:ring-gray-800 shadow-lg">
              {author.avatar ? (
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-300">
                  {author.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="flex-1 text-center md:text-left w-full">
              <div className="flex flex-col md:flex-row md:items-center md:space-x-3 space-y-2 md:space-y-0 mb-3">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {author.name}
                </h1>
                <span
                  className={`inline-flex self-center px-3 py-1 rounded-full text-xs font-medium ${roleBadgeColors[author.role]}`}
                >
                  {roleLabels[author.role] || author.role}
                </span>
                <div className="md:ml-auto">
                  <SubscribeButton
                    authorId={author.id}
                    authorName={author.name}
                  />
                </div>
              </div>

              {author.bio && (
                <p className="text-gray-600 dark:text-gray-400 mb-4 whitespace-pre-wrap max-w-2xl mx-auto md:mx-0">
                  {author.bio}
                </p>
              )}

              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>{author.email}</span>
                </div>

                {author.location && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{author.location}</span>
                  </div>
                )}

                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {t('author.platformMemberSince')}{' '}
                    {new Date(author.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {(author.website || author.github || author.twitter) && (
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                    {author.website && (
                      <a
                        href={author.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        <Globe className="w-4 h-4" />
                        <span>{t('author.website')}</span>
                      </a>
                    )}
                    {author.github && (
                      <a
                        href={`https://github.com/${author.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        <Github className="w-4 h-4" />
                        <span>@{author.github}</span>
                      </a>
                    )}
                    {author.twitter && (
                      <a
                        href={`https://twitter.com/${author.twitter}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        <Twitter className="w-4 h-4" />
                        <span>@{author.twitter}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: <FileText className="w-6 h-6" />,
              label: t('profile.articles'),
              value: stats.articlesCount,
              color:
                'text-primary-600 bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400',
            },
            {
              icon: <Eye className="w-6 h-6" />,
              label: t('profile.views'),
              value: stats.totalViews,
              color:
                'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
            },
            {
              icon: <Heart className="w-6 h-6" />,
              label: t('profile.likes'),
              value: stats.totalLikes,
              color:
                'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
            },
            {
              icon: <MessageSquare className="w-6 h-6" />,
              label: t('profile.commentsCount'),
              value: stats.totalComments,
              color:
                'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400',
            },
          ].map((item) => (
            <Card key={item.label}>
              <CardContent>
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${item.color}`}
                >
                  {item.icon}
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.value.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {item.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card>
        <CardHeader
          title={`${t('author.articles')} (${articles.length})`}
          subtitle={t('author.allPublications')}
        />

        <CardContent>
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 dark:text-gray-400">
                {t('author.noArticles')}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {articles.map((article) => (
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
                          {new Date(article.createdAt).toLocaleDateString()}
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
    </div>
  )
}

export default Author