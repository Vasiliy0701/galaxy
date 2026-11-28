import { apiClient } from './client'
import { ApiResponse } from '../types'

export interface AnalyticsOverview {
  totalArticles: number
  totalViews: number
  totalLikes: number
  totalComments: number
  totalUsers: number
  viewsGrowth: number // % за последнюю неделю
  likesGrowth: number
  commentsGrowth: number
}

export interface ViewsByDay {
  date: string
  views: number
  likes: number
  comments: number
}

export interface TopArticle {
  id: string
  title: string
  views: number
  likes: number
  category: string
}

export interface CategoryStats {
  category: string
  count: number
  views: number
  likes: number
}

export interface AuthorStats {
  authorId: string
  authorName: string
  authorAvatar?: string
  articlesCount: number
  totalViews: number
  totalLikes: number
}

export const analyticsApi = {
  // Общая статистика
  async getOverview(): Promise<AnalyticsOverview> {
    const response = await apiClient.get<ApiResponse<AnalyticsOverview>>(
      '/analytics/overview'
    )
    return response.data.data
  },

  // Просмотры по дням (последние N дней)
  async getViewsByDay(days = 30): Promise<ViewsByDay[]> {
    const response = await apiClient.get<ApiResponse<ViewsByDay[]>>(
      `/analytics/views-by-day?days=${days}`
    )
    return response.data.data
  },

  // Топ статей
  async getTopArticles(limit = 5): Promise<TopArticle[]> {
    const response = await apiClient.get<ApiResponse<TopArticle[]>>(
      `/analytics/top-articles?limit=${limit}`
    )
    return response.data.data
  },

  // Статистика по категориям
  async getCategoryStats(): Promise<CategoryStats[]> {
    const response = await apiClient.get<ApiResponse<CategoryStats[]>>(
      '/analytics/categories'
    )
    return response.data.data
  },

  // Статистика по авторам
  async getAuthorStats(limit = 5): Promise<AuthorStats[]> {
    const response = await apiClient.get<ApiResponse<AuthorStats[]>>(
      `/analytics/authors?limit=${limit}`
    )
    return response.data.data
  },
}