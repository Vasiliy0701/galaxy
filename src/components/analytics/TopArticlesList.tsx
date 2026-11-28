import React from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, Trophy } from 'lucide-react'
import { TopArticle } from '../../api/analytics'

interface TopArticlesListProps {
  articles: TopArticle[]
}

export const TopArticlesList: React.FC<TopArticlesListProps> = ({
  articles,
}) => {
  if (articles.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        Нет данных
      </div>
    )
  }

  const medalColors = [
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  ]

  return (
    <div className="space-y-3">
      {articles.map((article, index) => (
        <Link
          key={article.id}
          to={`/articles/${article.id}`}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
              index < 3
                ? medalColors[index]
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
            }`}
          >
            {index < 3 ? <Trophy className="w-4 h-4" /> : index + 1}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {article.title}
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              <span className="badge badge-primary text-[10px]">
                {article.category}
              </span>
              <span className="flex items-center space-x-0.5">
                <Eye className="w-3 h-3" />
                {article.views}
              </span>
              <span className="flex items-center space-x-0.5">
                <Heart className="w-3 h-3" />
                {article.likes}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}