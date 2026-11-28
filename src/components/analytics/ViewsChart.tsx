import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { ViewsByDay } from '../../api/analytics'

interface ViewsChartProps {
  data: ViewsByDay[]
}

export const ViewsChart: React.FC<ViewsChartProps> = ({ data }) => {
  // Форматируем дату для оси X
  const formattedData = data.map((item) => ({
    ...item,
    displayDate: new Date(item.date).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
    }),
  }))

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={formattedData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            className="stroke-gray-200 dark:stroke-gray-700"
          />
          <XAxis
            dataKey="displayDate"
            tick={{ fontSize: 12 }}
            className="text-gray-600 dark:text-gray-400"
            stroke="currentColor"
          />
          <YAxis
            tick={{ fontSize: 12 }}
            className="text-gray-600 dark:text-gray-400"
            stroke="currentColor"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '13px',
            }}
            labelFormatter={(label) => `Дата: ${label}`}
            formatter={(value: number, name: string) => {
              const labels: Record<string, string> = {
                views: 'Просмотры',
                likes: 'Лайки',
                comments: 'Комментарии',
              }
              return [value, labels[name] || name]
            }}
          />
          <Legend
            formatter={(value) => {
              const labels: Record<string, string> = {
                views: 'Просмотры',
                likes: 'Лайки',
                comments: 'Комментарии',
              }
              return labels[value] || value
            }}
            wrapperStyle={{ fontSize: '13px' }}
          />
          <Line
            type="monotone"
            dataKey="views"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="likes"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="comments"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}