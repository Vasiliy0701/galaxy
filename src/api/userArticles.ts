import { apiClient } from './client'
import { ApiResponse, Article } from '../types'

/**
 * Отдельный API для получения статей автора
 * (используется в подписках)
 */
export const userArticlesApi = {
  async getUserArticles(userId: string): Promise<Article[]> {
    const response = await apiClient.get<ApiResponse<Article[]>>(
      `/users/${userId}/articles`
    )
    return response.data.data
  },
}