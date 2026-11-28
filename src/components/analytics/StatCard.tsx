import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

interface StatCardProps {
  title: string
  value: number | string
  icon: React.ReactNode
  growth?: number // % роста
  color?: 'primary' | 'green' | 'red' | 'purple' | 'yellow'
  suffix?: string
}

const colorMap = {
  primary: {
    bg: 'bg-primary-100 dark:bg-primary-900/30',
    text: 'text-primary-600 dark:text-primary-400',
  },
  green: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
  },
  red: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-600 dark:text-red-400',
  },
  purple: {
    bg: 'bg-purple-100 dark:bg-purple-900/30',
    text: 'text-purple-600 dark:text-purple-400',
  },
  yellow: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    text: 'text-yellow-600 dark:text-yellow-400',
  },
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  growth,
  color = 'primary',
  suffix,
}) => {
  const colors = colorMap[color]
  const isPositive = growth !== undefined && growth >= 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className={clsx('w-12 h-12 rounded-lg flex items-center justify-center', colors.bg, colors.text)}>
          {icon}
        </div>

        {growth !== undefined && (
          <div
            className={clsx(
              'flex items-center space-x-1 text-xs font-medium px-2 py-1 rounded-full',
              isPositive
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>
              {isPositive ? '+' : ''}
              {growth}%
            </span>
          </div>
        )}
      </div>

      <p className="text-2xl font-bold text-gray-900 dark:text-white">
        {typeof value === 'number' ? value.toLocaleString('ru-RU') : value}
        {suffix && <span className="text-lg ml-1">{suffix}</span>}
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{title}</p>
    </div>
  )
}