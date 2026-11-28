import { useCallback, useEffect, useState } from 'react'
import {
  analyticsApi,
  AnalyticsOverview,
  AuthorStats,
  CategoryStats,
  TopArticle,
  ViewsByDay,
} from '../api/analytics'
import toast from 'react-hot-toast'

interface UseAnalyticsReturn {
  overview: AnalyticsOverview | null
  viewsByDay: ViewsByDay[]
  topArticles: TopArticle[]
  categoryStats: CategoryStats[]
  authorStats: AuthorStats[]
  isLoading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export const useAnalytics = (): UseAnalyticsReturn => {
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null)
  const [viewsByDay, setViewsByDay] = useState<ViewsByDay[]>([])
  const [topArticles, setTopArticles] = useState<TopArticle[]>([])
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([])
  const [authorStats, setAuthorStats] = useState<AuthorStats[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadAll = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const [ov, views, top, cats, authors] = await Promise.all([
        analyticsApi.getOverview(),
        analyticsApi.getViewsByDay(30),
        analyticsApi.getTopArticles(5),
        analyticsApi.getCategoryStats(),
        analyticsApi.getAuthorStats(5),
      ])

      setOverview(ov)
      setViewsByDay(views)
      setTopArticles(top)
      setCategoryStats(cats)
      setAuthorStats(authors)
    } catch (err: any) {
      const message =
        err.response?.data?.message || 'Ошибка загрузки аналитики'
      setError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAll()
  }, [loadAll])

  return {
    overview,
    viewsByDay,
    topArticles,
    categoryStats,
    authorStats,
    isLoading,
    error,
    refresh: loadAll,
  }
}