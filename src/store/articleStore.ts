import { create } from 'zustand'
import { Article } from '../types'

export interface ArticleFilters {
  query: string
  category: string
  tags: string[]
  sortBy: 'date' | 'likes' | 'views' | 'title'
  sortOrder: 'asc' | 'desc'
}

interface ArticleState {
  articles: Article[]
  currentArticle: Article | null
  isLoading: boolean
  total: number
  page: number
  limit: number
  totalPages: number
  filters: ArticleFilters

  setArticles: (articles: Article[]) => void
  setCurrentArticle: (article: Article | null) => void
  setLoading: (loading: boolean) => void
  setPagination: (data: {
    total: number
    page: number
    limit: number
    totalPages: number
  }) => void
  setFilters: (filters: Partial<ArticleFilters>) => void
  resetFilters: () => void
  setPage: (page: number) => void
  addArticle: (article: Article) => void
  likeArticle: (id: string) => void
}

const defaultFilters: ArticleFilters = {
  query: '',
  category: '',
  tags: [],
  sortBy: 'date',
  sortOrder: 'desc',
}

export const useArticleStore = create<ArticleState>((set) => ({
  articles: [],
  currentArticle: null,
  isLoading: false,
  total: 0,
  page: 1,
  limit: 6,
  totalPages: 0,
  filters: defaultFilters,

  setArticles: (articles) => set({ articles }),
  setCurrentArticle: (article) => set({ currentArticle: article }),
  setLoading: (loading) => set({ isLoading: loading }),

  setPagination: (data) =>
    set({
      total: data.total,
      page: data.page,
      limit: data.limit,
      totalPages: data.totalPages,
    }),

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
      page: 1, // сбрасываем страницу при смене фильтров
    })),

  resetFilters: () => set({ filters: defaultFilters, page: 1 }),

  setPage: (page) => set({ page }),

  addArticle: (article) =>
    set((state) => ({
      articles: [article, ...state.articles],
    })),

  likeArticle: (id) =>
    set((state) => ({
      articles: state.articles.map((article) =>
        article.id === id ? { ...article, likes: article.likes + 1 } : article
      ),
      currentArticle:
        state.currentArticle?.id === id
          ? { ...state.currentArticle, likes: state.currentArticle.likes + 1 }
          : state.currentArticle,
    })),
}))