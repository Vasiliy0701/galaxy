import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { WifiOff, Wifi } from 'lucide-react'
import clsx from 'clsx'

export const OfflineIndicator: React.FC = () => {
  const { t } = useTranslation()
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [showBack, setShowBack] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      setShowBack(true)
      setTimeout(() => setShowBack(false), 3000)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setShowBack(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  if (isOnline && !showBack) return null

  return (
    <div
      className={clsx(
        'fixed top-0 left-0 right-0 z-[200] py-2 px-4 text-center text-sm font-medium transition-colors shadow-lg',
        isOnline ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
      )}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="flex items-center justify-center space-x-2">
        {isOnline ? (
          <>
            <Wifi className="w-4 h-4" />
            <span>{t('pwa.backOnline')}</span>
          </>
        ) : (
          <>
            <WifiOff className="w-4 h-4" />
            <span>{t('pwa.offline')}</span>
          </>
        )}
      </div>
    </div>
  )
}