import { apiClient } from './client'
import { ApiResponse, Comment } from '../types'

export const commentApi = {
  // Получить комментарии статьи
  async getArticleComments(articleId: string): Promise<Comment[]> {
    const response = await apiClient.get<ApiResponse<Comment[]>>(
      `/articles/${articleId}/comments`
    )
    return response.data.data
  },

  // Создать комментарий
  async createComment(
    articleId: string,
    content: string,
    parentId?: string | null
  ): Promise<Comment> {
    const response = await apiClient.post<ApiResponse<Comment>>(
      `/articles/${articleId}/comments`,
      { content, parentId }
    )
    return response.data.data
  },

  // Обновить комментарий
  async updateComment(commentId: string, content: string): Promise<Comment> {
    const response = await apiClient.put<ApiResponse<Comment>>(
      `/comments/${commentId}`,
      { content }
    )
    return response.data.data
  },

  // Удалить комментарий
  async deleteComment(commentId: string): Promise<void> {
    await apiClient.delete(`/comments/${commentId}`)
  },

  // Лайк комментария
  async likeComment(commentId: string): Promise<Comment> {
    const response = await apiClient.post<ApiResponse<Comment>>(
      `/comments/${commentId}/like`
    )
    return response.data.data
  },
}