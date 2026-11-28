import { apiClient } from './client'
import { ApiResponse, User } from '../types'

export const subscriptionApi = {
  async getMySubscriptions(): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      '/subscriptions'
    )
    return response.data.data
  },

  async subscribe(authorId: string): Promise<void> {
    await apiClient.post(`/subscriptions/${authorId}`)
  },

  async unsubscribe(authorId: string): Promise<void> {
    await apiClient.delete(`/subscriptions/${authorId}`)
  },

  async getSubscribers(authorId: string): Promise<User[]> {
    const response = await apiClient.get<ApiResponse<User[]>>(
      `/authors/${authorId}/subscribers`
    )
    return response.data.data
  },
}