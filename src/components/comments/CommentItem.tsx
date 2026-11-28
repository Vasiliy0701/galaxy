import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  User,
  Heart,
  Edit3,
  Trash2,
  Reply,
  Check,
  X,
  Clock,
} from 'lucide-react'
import { Comment } from '../../types'
import { useComments } from '../../hooks/useComments'
import { Button } from '../common/Button/Button'
import clsx from 'clsx'

interface CommentItemProps {
  comment: Comment
  articleId: string
  depth?: number
}

export const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  articleId,
  depth = 0,
}) => {
  const { t } = useTranslation()
  const {
    currentUser,
    isAuthenticated,
    editComment,
    removeComment,
    likeComment,
    addComment,
  } = useComments()

  const [isEditing, setIsEditing] = useState(false)
  const [isReplying, setIsReplying] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [replyContent, setReplyContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isOwner = currentUser?.id === comment.author.id
  const isAdmin = currentUser?.role === 'admin'
  const canModify = isOwner || isAdmin

  const handleSaveEdit = async () => {
    if (!editContent.trim() || editContent === comment.content) {
      setIsEditing(false)
      return
    }
    setIsSubmitting(true)
    await editComment(comment.id, editContent)
    setIsSubmitting(false)
    setIsEditing(false)
  }

  const handleReply = async () => {
    if (!replyContent.trim()) return
    setIsSubmitting(true)
    const result = await addComment(articleId, replyContent, comment.id)
    setIsSubmitting(false)
    if (result) {
      setReplyContent('')
      setIsReplying(false)
    }
  }

  const handleDelete = async () => {
    await removeComment(comment.id)
  }

  const handleLike = async () => {
    await likeComment(comment.id)
  }

  const formatDate = (date: string) => {
    const d = new Date(date)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffMin = Math.floor(diffMs / 60000)
    const diffHour = Math.floor(diffMin / 60)
    const diffDay = Math.floor(diffHour / 24)

    if (diffMin < 1) return t('comments.justNow')
    if (diffMin < 60) return `${diffMin} ${t('comments.minAgo')}`
    if (diffHour < 24) return `${diffHour} ${t('comments.hourAgo')}`
    if (diffDay < 7) return `${diffDay} ${t('comments.dayAgo')}`
    return d.toLocaleDateString()
  }

  return (
    <div
      className={clsx(
        'relative',
        depth > 0 &&
          'ml-6 md:ml-12 pl-4 border-l-2 border-gray-200 dark:border-gray-700'
      )}
    >
      <div className="py-4">
        <div className="flex items-start space-x-3">
          <Link
            to={`/authors/${comment.author.id}`}
            className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden hover:opacity-80 transition-opacity"
          >
            {comment.author.avatar ? (
              <img
                src={comment.author.avatar}
                alt={comment.author.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            )}
          </Link>

          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-2">
              <Link
                to={`/authors/${comment.author.id}`}
                className="font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {comment.author.name}
              </Link>
              {comment.author.role === 'admin' && (
                <span className="badge badge-primary text-xs">
                  {t('article.admin')}
                </span>
              )}
              {comment.isEdited && (
                <span className="text-xs text-gray-400 dark:text-gray-500 italic">
                  {t('comments.edited')}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              <Clock className="w-3 h-3" />
              <span>{formatDate(comment.createdAt)}</span>
            </div>

            <div className="mt-2">
              {isEditing ? (
                <div className="space-y-2">
                  <textarea
                    className="input resize-none"
                    rows={3}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    autoFocus
                  />
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={handleSaveEdit}
                      loading={isSubmitting}
                      leftIcon={<Check className="w-4 h-4" />}
                    >
                      {t('comments.save')}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false)
                        setEditContent(comment.content)
                      }}
                      leftIcon={<X className="w-4 h-4" />}
                    >
                      {t('comments.cancel')}
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words">
                  {comment.content}
                </p>
              )}
            </div>

            {!isEditing && (
              <div className="flex items-center space-x-4 mt-3 text-sm">
                <button
                  onClick={handleLike}
                  className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Heart className="w-4 h-4" />
                  <span>{comment.likes}</span>
                </button>

                {isAuthenticated && (
                  <button
                    onClick={() => setIsReplying(!isReplying)}
                    className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <Reply className="w-4 h-4" />
                    <span>{t('comments.reply')}</span>
                  </button>
                )}

                {canModify && (
                  <>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>{t('comments.edit')}</span>
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{t('comments.delete')}</span>
                    </button>
                  </>
                )}
              </div>
            )}

            {isReplying && (
              <div className="mt-3 space-y-2">
                <textarea
                  className="input resize-none"
                  rows={3}
                  placeholder={`${t('comments.replyPlaceholder')} ${comment.author.name}...`}
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  autoFocus
                />
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={handleReply}
                    loading={isSubmitting}
                    leftIcon={<Reply className="w-4 h-4" />}
                  >
                    {t('comments.reply')}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setIsReplying(false)
                      setReplyContent('')
                    }}
                  >
                    {t('comments.cancel')}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-0">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              articleId={articleId}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}