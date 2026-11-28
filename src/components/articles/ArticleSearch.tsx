import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, X } from 'lucide-react'

interface ArticleSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  delay?: number
}

export const ArticleSearch: React.FC<ArticleSearchProps> = ({
  value: externalValue,
  onChange,
  placeholder,
  delay = 500,
}) => {
  const { t } = useTranslation()
  const [localValue, setLocalValue] = useState(externalValue)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setLocalValue(externalValue)
  }, [externalValue])

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      if (localValue !== externalValue) {
        onChange(localValue)
      }
    }, delay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [localValue, delay, onChange, externalValue])

  const handleClear = () => {
    setLocalValue('')
    onChange('')
  }

  const finalPlaceholder = placeholder || t('articles.searchPlaceholder')

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
      <input
        type="text"
        className="input pl-10 pr-10"
        placeholder={finalPlaceholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          aria-label="Clear"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}