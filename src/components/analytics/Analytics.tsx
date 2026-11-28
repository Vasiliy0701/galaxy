import React from 'react'
import {
  FileText,
  Eye,
  Heart,
  MessageSquare,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Users,
  Trophy,
} from 'lucide-react'
import { useAnalytics } from '../../hooks/useAnalytics'
import { Card, CardContent, CardHeader } from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { Loader } from '../../components/common/Loader/Loader'
import { StatCard } from '../../components/analytics/StatCard'
import { ViewsChart } from '../../components/analytics/ViewsChart'
import { CategoriesChart } from '../../components/analytics/CategoriesChart'
import { TopArticlesList } from '../../components/analytics/TopArticlesList'
import { AuthorsList } from '../../components/analytics/AuthorsList'

const Analytics: React.FC = () => {
  const {
    overview,
    viewsByDay,
    topArticles,
    categoryStats,
    authorStats,
    isLoading,
    refresh,
  } = useAnalytics()

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader size="xl" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1 flex items-center space-x-2">
            <BarChart3 className="w-8 h-8 text-primary-600" />
            <span>Аналитика</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Статистика платформы и топ-контент
          </p>
        </div>
        <Button
          variant="outline"
          onClick={refresh}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Обновить
        </Button>
      </div>

      {/* Stat cards */}
      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Всего статей"
            value={overview.totalArticles}
            icon={<FileText className="w-6 h-6" />}
            color="primary"
          />
          <StatCard
            title="Просмотров"
            value={overview.totalViews}
            icon={<Eye className="w-6 h-6" />}
            growth={overview.viewsGrowth}
            color="green"
          />
          <StatCard
            title="Лайков"
            value={overview.totalLikes}
            icon={<Heart className="w-6 h-6" />}
            growth={overview.likesGrowth}
            color="red"
          />
          <StatCard
            title="Комментариев"
            value={overview.totalComments}
            icon={<MessageSquare className="w-6 h-6" />}
            growth={overview.commentsGrowth}
            color="purple"
          />
        </div>
      )}

      {/* Secondary stats */}
      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard
            title="Пользователей на платформе"
            value={overview.totalUsers}
            icon={<Users className="w-6 h-6" />}
            color="yellow"
          />
          <StatCard
            title="Средний рост просмотров"
            value={`${overview.viewsGrowth}%`}
            icon={<TrendingUp className="w-6 h-6" />}
            color="green"
          />
        </div>
      )}

      {/* Views chart */}
      <Card>
        <CardHeader
          title="Активность за 30 дней"
          subtitle="Просмотры, лайки и комментарии по дням"
        />
        <CardContent>
          {viewsByDay.length > 0 ? (
            <ViewsChart data={viewsByDay} />
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              Нет данных для отображения
            </div>
          )}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader
          title="Статистика по категориям"
          subtitle="Просмотры по категориям статей"
        />
        <CardContent>
          {categoryStats.length > 0 ? (
            <CategoriesChart data={categoryStats} />
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              Нет данных
            </div>
          )}
        </CardContent>
      </Card>

      {/* Top Articles + Authors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader
            title="Топ статей"
            subtitle="Самые популярные публикации"
          />
          <CardContent>
            <TopArticlesList articles={topArticles} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Топ авторов"
            subtitle="Самые активные авторы"
          />
          <CardContent>
            <AuthorsList authors={authorStats} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Analytics