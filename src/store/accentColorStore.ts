import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AccentColor =
  | 'purple'
  | 'blue'
  | 'pink'
  | 'green'
  | 'orange'
  | 'red'

export interface AccentColorOption {
  id: AccentColor
  label: string
  labelEn: string
  primary: string
  preview: string // hex для превью кружка
}

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: 'purple',
    label: 'Фиолетовый',
    labelEn: 'Purple',
    primary: '#7c3aed',
    preview: '#7c3aed',
  },
  {
    id: 'blue',
    label: 'Синий',
    labelEn: 'Blue',
    primary: '#2563eb',
    preview: '#2563eb',
  },
  {
    id: 'pink',
    label: 'Розовый',
    labelEn: 'Pink',
    primary: '#ec4899',
    preview: '#ec4899',
  },
  {
    id: 'green',
    label: 'Зелёный',
    labelEn: 'Green',
    primary: '#10b981',
    preview: '#10b981',
  },
  {
    id: 'orange',
    label: 'Оранжевый',
    labelEn: 'Orange',
    primary: '#f97316',
    preview: '#f97316',
  },
  {
    id: 'red',
    label: 'Красный',
    labelEn: 'Red',
    primary: '#ef4444',
    preview: '#ef4444',
  },
]

interface AccentColorState {
  accentColor: AccentColor
  setAccentColor: (color: AccentColor) => void
}

// Применяем цвет к <html> через data-атрибут
function applyAccentColor(color: AccentColor) {
  document.documentElement.setAttribute('data-accent', color)
}

export const useAccentColorStore = create<AccentColorState>()(
  persist(
    (set) => ({
      accentColor: 'purple',

      setAccentColor: (color) => {
        set({ accentColor: color })
        applyAccentColor(color)
      },
    }),
    {
      name: 'galaxy-accent-color',
      onRehydrateStorage: () => (state) => {
        if (state?.accentColor) {
          applyAccentColor(state.accentColor)
        }
      },
    }
  )
)