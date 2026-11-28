import { useState, useEffect, useCallback, useRef } from 'react'
import { searchApi, SearchResults } from '../api/search'

const EMPTY_RESULTS: SearchResults = {
  articles: [],
  authors: [],
  tags: [],
  total: 0,
}

export const useGlobalSearch = (delay = 350) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResults>(EMPTY_RESULTS)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const clear = useCallback(() => {
    setQuery('')
    setResults(EMPTY_RESULTS)
    setError(null)
  }, [])

  useEffect(() => {
    // Отменяем предыдущий таймер
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Пустой запрос — очищаем результаты
    if (!query.trim()) {
      setResults(EMPTY_RESULTS)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    // Debounce
    timeoutRef.current = setTimeout(async () => {
      // Отменяем предыдущий запрос
      if (abortRef.current) {
        abortRef.current.abort()
      }

      try {
        const data = await searchApi.globalSearch({
          query: query.trim(),
          limit: 5,
        })
        setResults(data)
      } catch (err: any) {
        // Игнорируем отменённые запросы
        if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
          setError('Ошибка поиска')
          console.error('Search error:', err)
        }
      } finally {
        setIsLoading(false)
      }
    }, delay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [query, delay])

  return {
    query,
    setQuery,
    results,
    isLoading,
    error,
    clear,
  }
}