import React from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, X, Tag } from 'lucide-react'
import { ArticleFilters } from '../../store/articleStore'
import { Button } from '../common/Button/Button'

interface ArticleFiltersPanelProps {
  filters: ArticleFilters
  onChange: (filters: Partial<ArticleFilters>) => void
  onReset: () => void
  categories: string[]
  tags: string[]
}

export const ArticleFiltersPanel: React.FC<ArticleFiltersPanelProps> = ({
  filters,
  onChange,
  onReset,
  categories,
  tags,
}) => {
  const { t } = useTranslation()

  const SORT_OPTIONS = [
    { value: 'date', label: t('articles.sortDate') },
    { value: 'likes', label: t('articles.sortLikes') },
    { value: 'views', label: t('articles.sortViews') },
    { value: 'title', label: t('articles.sortTitle') },
  ] as const

  const hasActiveFilters =
    filters.category ||
    filters.tags.length > 0 ||
    filters.sortBy !== 'date' ||
    filters.sortOrder !== 'desc'

  const toggleTag = (tag: string) => {
    const isActive = filters.tags.includes(tag)
    onChange({
      tags: isActive
        ? filters.tags.filter((t) => t !== tag)
        : [...filters.tags, tag],
    })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Filter className="inline w-4 h-4 mr-1" />
            {t('articles.category')}
          </label>
          <select
            className="input"
            value={filters.category}
            onChange={(e) => onChange({ category: e.target.value })}
          >
            <option value="">{t('articles.allCategories')}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('articles.sort')}
          </label>
          <div className="flex space-x-2">
            <select
              className="input flex-1"
              value={filters.sortBy}
              onChange={(e) =>
                onChange({
                  sortBy: e.target.value as ArticleFilters['sortBy'],
                })
              }
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() =>
                onChange({
                  sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
                })
              }
              className="px-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              title={
                filters.sortOrder === 'asc'
                  ? t('articles.sortViews')
                  : t('articles.sortDate')
              }
            >
              {filters.sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      {tags.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            <Tag className="inline w-4 h-4 mr-1" />
            {t('articles.tags')}
          </label>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
              const isActive = filters.tags.includes(tag)
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-primary-400'
                  }`}
                >
                  #{tag}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {hasActiveFilters && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<X className="w-4 h-4" />}
          >
            {t('articles.resetFilters')}
          </Button>
        </div>
      )}
    </div>
  )
}