import { apiClient } from './client'
import { ApiResponse, Article, PaginatedResponse } from '../types'
import { ArticleFilters } from '../store/articleStore'

export interface GetArticlesParams {
  page?: number
  limit?: number
  query?: string
  category?: string
  tags?: string[]
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export const articleApi = {
  async getArticles(
    params: GetArticlesParams = {}
  ): Promise<PaginatedResponse<Article>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Article>>>(
      '/articles',
      {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          query: params.query || undefined,
          category: params.category || undefined,
          tags:
            params.tags && params.tags.length > 0
              ? params.tags.join(',')
              : undefined,
          sortBy: params.sortBy || 'date',
          sortOrder: params.sortOrder || 'desc',
        },
      }
    )
    return response.data.data
  },

  async getArticleById(id: string): Promise<Article> {
    const response = await apiClient.get<ApiResponse<Article>>(`/articles/${id}`)
    return response.data.data
  },

  async createArticle(article: {
    title: string
    description: string
    content: string
    category: string
    tags: string[]
    imageUrl?: string
  }): Promise<Article> {
    const response = await apiClient.post<ApiResponse<Article>>(
      '/articles',
      article
    )
    return response.data.data
  },

  async likeArticle(id: string): Promise<Article> {
    const response = await apiClient.post<ApiResponse<Article>>(
      `/articles/${id}/like`
    )
    return response.data.data
  },

  async addView(id: string): Promise<Article> {
    const response = await apiClient.post<ApiResponse<Article>>(
      `/articles/${id}/view`
    )
    return response.data.data
  },

  async getCategories(): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      '/articles/categories'
    )
    return response.data.data
  },

  async getPopularTags(): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      '/articles/tags'
    )
    return response.data.data
  },
}