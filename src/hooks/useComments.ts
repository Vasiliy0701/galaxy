import { useCallback } from 'react'
import { commentApi } from '../api/comments'
import { useCommentStore } from '../store/commentStore'
import { useAuthStore } from '../store/authStore'
import { useNotificationStore } from '../store/notificationStore'
import toast from 'react-hot-toast'

export const useComments = () => {
  const store = useCommentStore()
  const { user, isAuthenticated } = useAuthStore()

  const fetchComments = useCallback(
    async (articleId: string) => {
      store.setLoading(true)
      store.setError(null)

      try {
        const comments = await commentApi.getArticleComments(articleId)
        store.setComments(comments)
      } catch (err: any) {
        const message =
          err.response?.data?.message || 'Ошибка при загрузке комментариев'
        store.setError(message)
        toast.error(message)
      } finally {
        store.setLoading(false)
      }
    },
    [store]
  )

  const addComment = useCallback(
    async (articleId: string, content: string, parentId?: string | null) => {
      if (!isAuthenticated) {
        toast.error('Войдите, чтобы оставить комментарий')
        return null
      }

      if (!content.trim()) {
        toast.error('Комментарий не может быть пустым')
        return null
      }

      try {
        const comment = await commentApi.createComment(
          articleId,
          content.trim(),
          parentId
        )
        store.addComment(comment)

        // Добавляем уведомление
        useNotificationStore.getState().addNotification({
          type: 'success',
          title: parentId ? 'Ответ отправлен' : 'Комментарий добавлен',
          message: 'Ваш комментарий успешно опубликован',
          link: `/articles/${articleId}`,
        })

        toast.success(parentId ? 'Ответ добавлен' : 'Комментарий добавлен')
        return comment
      } catch (err: any) {
        const message =
          err.response?.data?.message || 'Ошибка при создании комментария'
        toast.error(message)
        return null
      }
    },
    [store, isAuthenticated]
  )

  const editComment = useCallback(
    async (commentId: string, content: string) => {
      if (!content.trim()) {
        toast.error('Комментарий не может быть пустым')
        return
      }

      try {
        await commentApi.updateComment(commentId, content.trim())
        store.updateComment(commentId, content.trim())
        toast.success('Комментарий обновлён')
      } catch (err: any) {
        const message =
          err.response?.data?.message || 'Ошибка при обновлении'
        toast.error(message)
      }
    },
    [store]
  )

  const removeComment = useCallback(
    async (commentId: string) => {
      if (!confirm('Удалить комментарий?')) return

      try {
        await commentApi.deleteComment(commentId)
        store.deleteComment(commentId)
        toast.success('Комментарий удалён')
      } catch (err: any) {
        const message =
          err.response?.data?.message || 'Ошибка при удалении'
        toast.error(message)
      }
    },
    [store]
  )

  const likeComment = useCallback(
    async (commentId: string) => {
      if (!isAuthenticated) {
        toast.error('Войдите, чтобы лайкать')
        return
      }

      try {
        await commentApi.likeComment(commentId)
        store.likeComment(commentId)
      } catch (err: any) {
        toast.error('Ошибка при лайке')
      }
    },
    [store, isAuthenticated]
  )

  return {
    comments: store.comments,
    isLoading: store.isLoading,
    error: store.error,
    currentUser: user,
    isAuthenticated,
    fetchComments,
    addComment,
    editComment,
    removeComment,
    likeComment,
    clearComments: store.clearComments,
  }
}