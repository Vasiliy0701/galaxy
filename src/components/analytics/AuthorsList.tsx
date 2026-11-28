import React from 'react'
import { Link } from 'react-router-dom'
import { User, FileText, Eye, Heart } from 'lucide-react'
import { AuthorStats } from '../../api/analytics'

interface AuthorsListProps {
  authors: AuthorStats[]
}

export const AuthorsList: React.FC<AuthorsListProps> = ({ authors }) => {
  if (authors.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        Нет данных
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {authors.map((author) => (
        <Link
          key={author.authorId}
          to={`/authors/${author.authorId}`}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
        >
          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center overflow-hidden flex-shrink-0">
            {author.authorAvatar ? (
              <img
                src={author.authorAvatar}
                alt={author.authorName}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {author.authorName}
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              <span className="flex items-center space-x-0.5">
                <FileText className="w-3 h-3" />
                {author.articlesCount}
              </span>
              <span className="flex items-center space-x-0.5">
                <Eye className="w-3 h-3" />
                {author.totalViews}
              </span>
              <span className="flex items-center space-x-0.5">
                <Heart className="w-3 h-3" />
                {author.totalLikes}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}