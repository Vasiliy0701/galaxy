export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'editor' | 'user'
  avatar?: string
  bio?: string
  location?: string
  website?: string
  github?: string
  twitter?: string
  createdAt: string
  updatedAt: string
}

export interface Article {
  id: string
  title: string
  description: string
  content: string
  author: User
  category: string
  tags: string[]
  likes: number
  views: number
  commentsCount: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
  imageUrl?: string
  readingTime?: number
}

export interface Comment {
  id: string
  content: string
  author: User
  articleId: string
  parentId?: string | null
  likes: number
  isEdited: boolean
  createdAt: string
  updatedAt: string
  replies?: Comment[]
}

export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
  timestamp: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface LoginData {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}