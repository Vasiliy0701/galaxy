import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MessageSquare, Send, LogIn } from 'lucide-react'
import { useComments } from '../../hooks/useComments'
import { Card, CardContent } from '../common/Card/Card'
import { Button } from '../common/Button/Button'
import { Loader } from '../common/Loader/Loader'
import { CommentItem } from './CommentItem'

interface CommentListProps {
  articleId: string
}

export const CommentList: React.FC<CommentListProps> = ({ articleId }) => {
  const { t } = useTranslation()
  const {
    comments,
    isLoading,
    isAuthenticated,
    currentUser,
    fetchComments,
    addComment,
    clearComments,
  } = useComments()

  const [newComment, setNewComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchComments(articleId)
    return () => clearComments()
  }, [articleId, fetchComments, clearComments])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setIsSubmitting(true)
    const result = await addComment(articleId, newComment)
    setIsSubmitting(false)
    if (result) setNewComment('')
  }

  const totalComments = comments.reduce((acc, c) => {
    let count = 1
    if (c.replies) count += c.replies.length
    return acc + count
  }, 0)

  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {t('comments.title')}{' '}
              {totalComments > 0 && (
                <span className="text-gray-500 font-normal">
                  ({totalComments})
                </span>
              )}
            </h2>
          </div>
        </div>

        {isAuthenticated ? (
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    {currentUser?.name?.[0]?.toUpperCase()}
                  </span>
                )}
              </div>

              <div className="flex-1">
                <textarea
                  className="input resize-none"
                  rows={3}
                  placeholder={t('comments.placeholder')}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="flex justify-end mt-2">
                  <Button
                    type="submit"
                    size="sm"
                    loading={isSubmitting}
                    disabled={!newComment.trim()}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    {t('comments.send')}
                  </Button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <p className="text-sm text-blue-900 dark:text-blue-300">
                {t('comments.loginToComment')}
              </p>
              <Link to="/login">
                <Button size="sm" leftIcon={<LogIn className="w-4 h-4" />}>
                  {t('comments.login')}
                </Button>
              </Link>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader />
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-gray-400">
              {t('comments.noComments')}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-700/50">
            {comments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                articleId={articleId}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}