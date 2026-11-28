import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface BookmarkState {
  bookmarks: string[]

  toggleBookmark: (articleId: string) => boolean
  isBookmarked: (articleId: string) => boolean
  removeBookmark: (articleId: string) => void
  clearBookmarks: () => void
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],

      toggleBookmark: (articleId) => {
        const exists = get().bookmarks.includes(articleId)

        if (exists) {
          set((state) => ({
            bookmarks: state.bookmarks.filter((id) => id !== articleId),
          }))
          return false
        }

        set((state) => ({ bookmarks: [...state.bookmarks, articleId] }))
        return true
      },

      isBookmarked: (articleId) => get().bookmarks.includes(articleId),

      removeBookmark: (articleId) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((id) => id !== articleId),
        })),

      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'bookmarks-storage',
    }
  )
)