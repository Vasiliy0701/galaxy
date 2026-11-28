import { apiClient } from './client'
import { ApiResponse, Article, User } from '../types'

export interface UserStats {
  articlesCount: number
  totalViews: number
  totalLikes: number
  totalComments: number
}

export interface UserProfile extends User {
  stats: UserStats
}

export const userApi = {
  // Получить профиль пользователя по ID
  async getUserById(id: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`)
    return response.data.data
  },

  // Получить статистику пользователя
  async getUserStats(id: string): Promise<UserStats> {
    const response = await apiClient.get<ApiResponse<UserStats>>(
      `/users/${id}/stats`
    )
    return response.data.data
  },

  // Получить статьи пользователя
  async getUserArticles(id: string): Promise<Article[]> {
    const response = await apiClient.get<ApiResponse<Article[]>>(
      `/users/${id}/articles`
    )
    return response.data.data
  },

  // Получить список всех авторов
  async getAuthors(): Promise<User[]> {
    const response = await apiClient.get<ApiResponse<User[]>>('/users')
    return response.data.data
  },
}