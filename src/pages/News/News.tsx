import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Newspaper, TrendingUp, Clock, Eye } from 'lucide-react'
import { newsApi } from '../../api/news'
import { News as NewsType } from '../../types'
import { Card, CardContent } from '../../components/common/Card/Card'
import { Loader } from '../../components/common/Loader/Loader'
import { Button } from '../../components/common/Button/Button'

const News: React.FC = () => {
  const [news, setNews] = useState<NewsType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    const loadNews = async () => {
      setIsLoading(true)
      try {
        const data = await newsApi.getNews(1, 50)
        setNews(data.items)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    loadNews()
  }, [])

  const filtered = news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !category || item.category === category
    return matchesSearch && matchesCategory
  })

  const categories = Array.from(new Set(news.map((n) => n.category)))
  const breakingNews = filtered.filter((n) => n.isBreaking)

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Новости</h1>
        <p className="text-gray-600">Последние события из мира технологий</p>
      </div>

      {breakingNews.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
          <div className="flex items-center mb-2">
            <TrendingUp className="w-5 h-5 text-red-600 mr-2" />
            <span className="font-bold text-red-600 uppercase text-sm">
              Срочные новости
            </span>
          </div>
          {breakingNews.map((item) => (
            <p key={item.id} className="font-semibold text-gray-900">
              {item.title}
            </p>
          ))}
        </div>
      )}

      <Card>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск новостей..."
                className="input pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Все категории</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Newspaper className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Новости не найдены</h3>
            <p className="text-gray-600 mb-6">Попробуйте изменить фильтры</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch('')
                setCategory('')
              }}
            >
              Сбросить фильтры
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Card key={item.id} hover clickable>
              <div className="h-40 bg-gray-200 rounded-t-xl overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Newspaper className="w-12 h-12 text-gray-400" />
                  </div>
                )}
              </div>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <span className="badge badge-secondary">{item.category}</span>
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(item.publishedAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-3">
                  {item.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{item.source}</span>
                  <span className="flex items-center">
                    <Eye className="w-3 h-3 mr-1" />
                    {item.views}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default News