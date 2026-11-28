import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Newspaper,
  User,
  Heart,
  Eye,
  MessageSquare,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useArticles } from '../../hooks/useArticles'
import { Card, CardContent } from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'
import { Pagination } from '../../components/common/Pagination/Pagination'
import { ArticleSearch } from '../../components/articles/ArticleSearch'
import { ArticleFiltersPanel } from '../../components/articles/ArticleFiltersPanel'
import { articleApi } from '../../api/articles'

const Articles: React.FC = () => {
  const { t } = useTranslation()
  const {
    articles,
    isLoading,
    total,
    page,
    limit,
    totalPages,
    filters,
    fetchArticles,
    updateFilters,
    resetFilters,
    setPage,
  } = useArticles()

  const [categories, setCategories] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const loadMeta = async () => {
      try {
        const [cats, tgs] = await Promise.all([
          articleApi.getCategories(),
          articleApi.getPopularTags(),
        ])
        setCategories(cats)
        setTags(tgs)
      } catch {
        // игнорируем
      }
    }
    loadMeta()
  }, [])

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles, filters, page])

  const hasActiveFilters =
    filters.category || filters.tags.length > 0 || filters.query

  const fromItem = total === 0 ? 0 : (page - 1) * limit + 1
  const toItem = Math.min(page * limit, total)

  const getArticlesWord = (count: number) => {
    if (count === 1) return t('articles.article')
    if (count < 5) return t('articles.articles2')
    return t('articles.articles5')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1 text-gray-900 dark:text-white">
            {t('articles.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {total > 0
              ? `${t('articles.found')} ${total} ${getArticlesWord(total)}`
              : t('articles.subtitle')}
          </p>
        </div>
        <Link to="/articles/new">
          <Button>{t('articles.writeArticle')}</Button>
        </Link>
      </div>

      {/* Search + Filter toggle */}
      <Card>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1">
                <ArticleSearch
                  value={filters.query}
                  onChange={(query) => updateFilters({ query })}
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              >
                <span className="hidden md:inline">
                  {t('articles.filters')}
                </span>
                {hasActiveFilters && (
                  <span className="ml-1 w-2 h-2 bg-primary-600 rounded-full" />
                )}
              </Button>
            </div>

            {showFilters && (
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <ArticleFiltersPanel
                  filters={filters}
                  onChange={updateFilters}
                  onReset={resetFilters}
                  categories={categories}
                  tags={tags}
                />
              </div>
            )}

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {t('articles.active')}:
                </span>
                {filters.query && (
                  <span className="badge badge-primary">
                    {t('articles.search')}: "{filters.query}"
                    <button
                      onClick={() => updateFilters({ query: '' })}
                      className="ml-1 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.category && (
                  <span className="badge badge-primary">
                    {filters.category}
                    <button
                      onClick={() => updateFilters({ category: '' })}
                      className="ml-1 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {filters.tags.map((tag) => (
                  <span key={tag} className="badge badge-primary">
                    #{tag}
                    <button
                      onClick={() =>
                        updateFilters({
                          tags: filters.tags.filter((t) => t !== tag),
                        })
                      }
                      className="ml-1 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader size="lg" />
        </div>
      ) : articles.length === 0 ? (
        <Card>
          <CardContent className="text-center py-16">
            <Newspaper className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              {t('articles.nothingFound')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {hasActiveFilters
                ? t('articles.tryChangeSearch')
                : t('articles.noArticles')}
            </p>
            {hasActiveFilters && (
              <Button variant="outline" onClick={resetFilters}>
                {t('articles.resetFilters')}
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {t('articles.showing')} {fromItem}–{toItem} {t('articles.of')}{' '}
            {total}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Card key={article.id} hover>
                <Link to={`/articles/${article.id}`} className="block">
                  <div className="md:flex">
                    <div className="md:w-2/5">
                      <div className="h-48 md:h-full bg-gray-200 dark:bg-gray-700 rounded-t-xl md:rounded-l-xl md:rounded-tr-none overflow-hidden">
                        {article.imageUrl ? (
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Newspaper className="w-12 h-12 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="md:w-3/5 p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="badge badge-primary text-xs">
                          {article.category}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(article.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-gray-900 dark:text-white">
                        {article.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                        {article.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <Link
                          to={`/authors/${article.author.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center space-x-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        >
                          <User className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[100px]">
                            {article.author.name}
                          </span>
                        </Link>

                        <div className="flex items-center space-x-3">
                          <span className="flex items-center space-x-0.5">
                            <Heart className="w-3.5 h-3.5" />
                            {article.likes}
                          </span>
                          <span className="flex items-center space-x-0.5">
                            <Eye className="w-3.5 h-3.5" />
                            {article.views}
                          </span>
                          <span className="flex items-center space-x-0.5">
                            <MessageSquare className="w-3.5 h-3.5" />
                            {article.commentsCount}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Articles