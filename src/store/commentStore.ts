import { create } from 'zustand'
import { Comment } from '../types'

interface CommentState {
  comments: Comment[]
  isLoading: boolean
  error: string | null

  setComments: (comments: Comment[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  addComment: (comment: Comment) => void
  updateComment: (commentId: string, content: string) => void
  deleteComment: (commentId: string) => void
  likeComment: (commentId: string) => void
  clearComments: () => void
}

export const useCommentStore = create<CommentState>((set) => ({
  comments: [],
  isLoading: false,
  error: null,

  setComments: (comments) => set({ comments }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  addComment: (comment) =>
    set((state) => {
      if (comment.parentId) {
        // добавляем ответ к родителю
        return {
          comments: state.comments.map((c) =>
            c.id === comment.parentId
              ? { ...c, replies: [...(c.replies || []), comment] }
              : c
          ),
        }
      }
      return { comments: [comment, ...state.comments] }
    }),

  updateComment: (commentId, content) =>
    set((state) => ({
      comments: state.comments.map((c) => {
        if (c.id === commentId) {
          return { ...c, content, isEdited: true }
        }
        if (c.replies?.some((r) => r.id === commentId)) {
          return {
            ...c,
            replies: c.replies.map((r) =>
              r.id === commentId ? { ...r, content, isEdited: true } : r
            ),
          }
        }
        return c
      }),
    })),

  deleteComment: (commentId) =>
    set((state) => ({
      comments: state.comments
        .filter((c) => c.id !== commentId)
        .map((c) => ({
          ...c,
          replies: c.replies?.filter((r) => r.id !== commentId),
        })),
    })),

  likeComment: (commentId) =>
    set((state) => ({
      comments: state.comments.map((c) => {
        if (c.id === commentId) {
          return { ...c, likes: c.likes + 1 }
        }
        if (c.replies?.some((r) => r.id === commentId)) {
          return {
            ...c,
            replies: c.replies.map((r) =>
              r.id === commentId ? { ...r, likes: r.likes + 1 } : r
            ),
          }
        }
        return c
      }),
    })),

  clearComments: () => set({ comments: [], error: null }),
}))