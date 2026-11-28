import { useCallback } from 'react'
import { articleApi } from '../api/articles'
import { useArticleStore, ArticleFilters } from '../store/articleStore'
import toast from 'react-hot-toast'

export const useArticles = () => {
  const store = useArticleStore()

  const fetchArticles = useCallback(async () => {
    store.setLoading(true)

    try {
      const { page, limit, filters } = useArticleStore.getState()

      const response = await articleApi.getArticles({
        page,
        limit,
        query: filters.query,
        category: filters.category,
        tags: filters.tags,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      })

      store.setArticles(response.items)
      store.setPagination({
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.totalPages,
      })
    } catch (err: any) {
      toast.error('Ошибка при загрузке статей')
      throw err
    } finally {
      store.setLoading(false)
    }
  }, [store])

  const fetchArticle = useCallback(
    async (id: string) => {
      store.setLoading(true)

      try {
        const article = await articleApi.getArticleById(id)
        store.setCurrentArticle(article)
      } catch (err: any) {
        toast.error('Ошибка при загрузке статьи')
        throw err
      } finally {
        store.setLoading(false)
      }
    },
    [store]
  )

  const createArticle = useCallback(
    async (articleData: {
      title: string
      description: string
      content: string
      category: string
      tags: string[]
      imageUrl?: string
    }) => {
      try {
        const article = await articleApi.createArticle(articleData)
        store.addArticle(article)
        toast.success('Статья создана успешно!')
        return article
      } catch (err: any) {
        toast.error('Ошибка при создании статьи')
        throw err
      }
    },
    [store]
  )

  const likeArticle = useCallback(
    async (id: string) => {
      try {
        const article = await articleApi.likeArticle(id)
        store.likeArticle(id)
        return article
      } catch (err: any) {
        toast.error('Ошибка при добавлении лайка')
        throw err
      }
    },
    [store]
  )

  const updateFilters = useCallback(
    (filters: Partial<ArticleFilters>) => {
      store.setFilters(filters)
    },
    [store]
  )

  const resetFilters = useCallback(() => {
    store.resetFilters()
  }, [store])

  const setPage = useCallback(
    (page: number) => {
      store.setPage(page)
    },
    [store]
  )

  return {
    articles: store.articles,
    currentArticle: store.currentArticle,
    isLoading: store.isLoading,
    total: store.total,
    page: store.page,
    limit: store.limit,
    totalPages: store.totalPages,
    filters: store.filters,
    fetchArticles,
    fetchArticle,
    createArticle,
    likeArticle,
    updateFilters,
    resetFilters,
    setPage,
  }
}