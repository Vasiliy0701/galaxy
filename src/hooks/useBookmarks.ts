import { useCallback, useState, useEffect } from 'react'
import { useBookmarkStore } from '../store/bookmarkStore'
import { articleApi } from '../api/articles'
import { Article } from '../types'
import toast from 'react-hot-toast'

export const useBookmarks = () => {
  const {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    removeBookmark,
    clearBookmarks,
  } = useBookmarkStore()

  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleToggle = useCallback(
    (articleId: string, articleTitle?: string) => {
      const wasAdded = toggleBookmark(articleId)
      if (articleTitle) {
        toast.success(
          wasAdded
            ? `"${articleTitle}" добавлено в закладки`
            : `Удалено из закладок`
        )
      }
      return wasAdded
    },
    [toggleBookmark]
  )

  // Загружаем все статьи из закладок
  const fetchBookmarkedArticles = useCallback(async () => {
    if (bookmarks.length === 0) {
      setArticles([])
      return
    }

    setIsLoading(true)
    try {
      const results = await Promise.all(
        bookmarks.map((id) => articleApi.getArticleById(id).catch(() => null))
      )
      const validArticles = results.filter((a): a is Article => a !== null)
      setArticles(validArticles)
    } catch (err) {
      console.error('Error loading bookmarks:', err)
      toast.error('Не удалось загрузить закладки')
    } finally {
      setIsLoading(false)
    }
  }, [bookmarks])

  useEffect(() => {
    fetchBookmarkedArticles()
  }, [fetchBookmarkedArticles])

  return {
    bookmarks,
    articles,
    isLoading,
    count: bookmarks.length,
    isBookmarked,
    toggleBookmark: handleToggle,
    removeBookmark,
    clearBookmarks,
    refresh: fetchBookmarkedArticles,
  }
}