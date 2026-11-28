import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SubscriptionState {
  subscriptions: string[]

  subscribe: (authorId: string) => void
  unsubscribe: (authorId: string) => void
  isSubscribed: (authorId: string) => boolean
  toggleSubscription: (authorId: string) => boolean
  clearAll: () => void
  count: () => number
}

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      subscriptions: [],

      subscribe: (authorId) =>
        set((state) => ({
          subscriptions: state.subscriptions.includes(authorId)
            ? state.subscriptions
            : [...state.subscriptions, authorId],
        })),

      unsubscribe: (authorId) =>
        set((state) => ({
          subscriptions: state.subscriptions.filter((id) => id !== authorId),
        })),

      isSubscribed: (authorId) => get().subscriptions.includes(authorId),

      toggleSubscription: (authorId) => {
        const exists = get().subscriptions.includes(authorId)

        if (exists) {
          set((state) => ({
            subscriptions: state.subscriptions.filter((id) => id !== authorId),
          }))
          return false
        }

        set((state) => ({
          subscriptions: [...state.subscriptions, authorId],
        }))
        return true
      },

      clearAll: () => set({ subscriptions: [] }),

      count: () => get().subscriptions.length,
    }),
    {
      name: 'subscription-storage',
    }
  )
)