import { apiClient } from './client'
import { ApiResponse, Article, User } from '../types'

export interface SearchResults {
  articles: Article[]
  authors: User[]
  tags: string[]
  total: number
}

export interface SearchParams {
  query: string
  limit?: number
}

export const searchApi = {
  async globalSearch(params: SearchParams): Promise<SearchResults> {
    const response = await apiClient.get<ApiResponse<SearchResults>>('/search', {
      params: {
        q: params.query,
        limit: params.limit || 5,
      },
    })
    return response.data.data
  },
}