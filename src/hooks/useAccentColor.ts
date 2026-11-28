import { useEffect } from 'react'
import {
  useAccentColorStore,
  AccentColor,
  ACCENT_COLORS,
  AccentColorOption,
} from '../store/accentColorStore'

export const useAccentColor = () => {
  const { accentColor, setAccentColor } = useAccentColorStore()

  // Начальное применение цвета при монтировании
  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accentColor)
  }, [accentColor])

  const currentColor: AccentColorOption =
    ACCENT_COLORS.find((c) => c.id === accentColor) || ACCENT_COLORS[0]

  return {
    accentColor,
    currentColor,
    allColors: ACCENT_COLORS,
    setAccentColor,
  }
}