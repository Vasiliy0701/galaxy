import React from 'react'
import clsx from 'clsx'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  clickable?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  clickable = false,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'card',
        hover && 'card-hover',
        clickable && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  noPadding?: boolean
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className,
  noPadding = false,
  ...props
}) => {
  return (
    <div className={clsx(!noPadding && 'p-6', className)} {...props}>
      {children}
    </div>
  )
}

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  className,
  children,
  ...props
}) => {
  return (
    <div className={clsx('mb-6', className)} {...props}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}