import { apiClient } from './client'
import { News, PaginatedResponse, ApiResponse } from '../types'

export const newsApi = {
  async getNews(page = 1, limit = 10): Promise<PaginatedResponse<News>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<News>>>('/news', {
      params: { page, limit },
    })
    return response.data.data
  },

  async getNewsById(id: string): Promise<News> {
    const response = await apiClient.get<ApiResponse<News>>(`/news/${id}`)
    return response.data.data
  },
}