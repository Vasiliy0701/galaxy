import { useCallback, useEffect, useState } from 'react'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useAuthStore } from '../store/authStore'
import { userApi } from '../api/users'
import { userArticlesApi } from '../api/userArticles'
import { Article, User } from '../types'
import toast from 'react-hot-toast'

export const useSubscriptions = () => {
  const {
    subscriptions,
    subscribe,
    unsubscribe,
    isSubscribed,
    toggleSubscription,
    clearAll,
    count,
  } = useSubscriptionStore()

  const { user: currentUser } = useAuthStore()
  const [authors, setAuthors] = useState<User[]>([])
  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Загружаем авторов и их статьи
  const fetchAuthorsAndArticles = useCallback(async () => {
    if (subscriptions.length === 0) {
      setAuthors([])
      setArticles([])
      return
    }

    setIsLoading(true)
    try {
      // Загружаем авторов
      const authorPromises = subscriptions.map((id) =>
        userApi.getUserById(id).catch(() => null)
      )
      const authorsData = await Promise.all(authorPromises)
      const validAuthors = authorsData.filter((a): a is User => a !== null)
      setAuthors(validAuthors)

      // Загружаем статьи всех авторов
      const articlePromises = subscriptions.map((id) =>
        userArticlesApi.getUserArticles(id).catch(() => [])
      )
      const articlesArrays = await Promise.all(articlePromises)
      const allArticles = articlesArrays
        .flat()
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      setArticles(allArticles)
    } catch (err) {
      console.error('Error loading subscriptions:', err)
      toast.error('Не удалось загрузить подписки')
    } finally {
      setIsLoading(false)
    }
  }, [subscriptions])

  useEffect(() => {
    fetchAuthorsAndArticles()
  }, [fetchAuthorsAndArticles])

  const handleToggle = useCallback(
    (authorId: string, authorName?: string) => {
      // Проверка: не подписываемся на себя
      if (currentUser?.id === authorId) {
        toast.error('Нельзя подписаться на самого себя')
        return false
      }

      const wasSubscribed = toggleSubscription(authorId)

      if (authorName) {
        toast.success(
          wasSubscribed
            ? `Вы подписались на ${authorName}`
            : `Вы отписались от ${authorName}`
        )
      }

      return wasSubscribed
    },
    [toggleSubscription, currentUser]
  )

  return {
    subscriptions,
    authors,
    articles,
    isLoading,
    count: count(),
    isSubscribed,
    toggleSubscription: handleToggle,
    subscribe,
    unsubscribe,
    clearAll,
    refresh: fetchAuthorsAndArticles,
  }
}