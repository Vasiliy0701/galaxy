import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowLeft,
  Heart,
  Eye,
  Calendar,
  Clock,
  User,
  Share2,
  Bookmark,
} from 'lucide-react'
import { useArticles } from '../../hooks/useArticles'
import { useBookmarks } from '../../hooks/useBookmarks'
import { Card, CardContent } from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'
import { CommentList } from '../../components/comments/CommentList'
import { SubscribeButton } from '../../components/common/SubscribeButton/SubscribeButton'
import toast from 'react-hot-toast'

const ArticleDetail: React.FC = () => {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentArticle, isLoading, fetchArticle, likeArticle } = useArticles()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const [isLiked, setIsLiked] = useState(false)

  useEffect(() => {
    if (id) {
      fetchArticle(id)
    }
  }, [id, fetchArticle])

  const bookmarked = id ? isBookmarked(id) : false

  const handleLike = async () => {
    if (!id) return
    try {
      await likeArticle(id)
      setIsLiked(true)
      toast.success('👍')
    } catch (error) {
      toast.error('Ошибка')
    }
  }

  const handleBookmark = () => {
    if (id && currentArticle) {
      toggleBookmark(id, currentArticle.title)
    }
  }

  const handleShare = async () => {
    const url = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: currentArticle?.title,
          text: currentArticle?.description,
          url,
        })
      } catch (err) {
        // отменено
      }
    } else {
      await navigator.clipboard.writeText(url)
      toast.success('📋')
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader size="xl" />
      </div>
    )
  }

  if (!currentArticle) {
    return (
      <Card>
        <CardContent className="text-center py-16">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            {t('article.notFound')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t('article.deletedOrMoved')}
          </p>
          <Link to="/articles">
            <Button leftIcon={<ArrowLeft className="w-5 h-5" />}>
              {t('article.backToArticles')}
            </Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  const roleLabel =
    currentArticle.author.role === 'admin'
      ? t('article.admin')
      : currentArticle.author.role === 'editor'
      ? t('article.editor')
      : t('article.author')

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button
        variant="outline"
        size="sm"
        onClick={() => navigate('/articles')}
        leftIcon={<ArrowLeft className="w-4 h-4" />}
      >
        {t('article.backToArticles')}
      </Button>

      <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
        {currentArticle.imageUrl && (
          <div className="h-64 md:h-96 bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <img
              src={currentArticle.imageUrl}
              alt={currentArticle.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 md:p-10">
          <div className="flex items-center justify-between mb-4">
            <span className="badge badge-primary text-sm px-3 py-1">
              {currentArticle.category}
            </span>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-4">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(currentArticle.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>
                  {currentArticle.readingTime} {t('article.minRead')}
                </span>
              </div>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            {currentArticle.title}
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            {currentArticle.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-y border-gray-200 dark:border-gray-700 mb-8">
            <div className="flex items-center gap-3">
              <Link
                to={`/authors/${currentArticle.author.id}`}
                className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center overflow-hidden">
                  {currentArticle.author.avatar ? (
                    <img
                      src={currentArticle.author.avatar}
                      alt={currentArticle.author.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {currentArticle.author.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {roleLabel}
                  </p>
                </div>
              </Link>

              <SubscribeButton
                authorId={currentArticle.author.id}
                authorName={currentArticle.author.name}
                size="sm"
                variant="outline"
              />
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{currentArticle.views}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{currentArticle.likes}</span>
              </div>
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
            {currentArticle.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold mt-6 mb-4">
                    {paragraph.replace('# ', '')}
                  </h2>
                )
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h3 key={index} className="text-xl font-semibold mt-4 mb-3">
                    {paragraph.replace('## ', '')}
                  </h3>
                )
              }
              if (paragraph.trim() === '') return null
              return (
                <p
                  key={index}
                  className="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              )
            })}
          </div>

          {currentArticle.tags && currentArticle.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {currentArticle.tags.map((tag) => (
                <span
                  key={tag}
                  className="badge bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <Button
                variant={isLiked ? 'primary' : 'outline'}
                onClick={handleLike}
                leftIcon={<Heart className="w-5 h-5" />}
              >
                {isLiked ? t('article.liked') : t('article.likes')} (
                {currentArticle.likes})
              </Button>

              <Button
                variant="outline"
                onClick={handleShare}
                leftIcon={<Share2 className="w-5 h-5" />}
              >
                {t('article.share')}
              </Button>
            </div>

            <Button
              variant={bookmarked ? 'primary' : 'ghost'}
              onClick={handleBookmark}
              leftIcon={<Bookmark className="w-5 h-5" />}
            >
              {bookmarked ? t('article.saved') : t('article.save')}
            </Button>
          </div>
        </div>
      </article>

      <CommentList articleId={currentArticle.id} />
    </div>
  )
}

export default ArticleDetail