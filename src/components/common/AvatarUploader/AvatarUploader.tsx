import React, { useRef, useState, ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Camera, X, Loader2, AlertCircle } from 'lucide-react'
import { resizeImage, validateImage } from '../../../utils/imageUtils'
import clsx from 'clsx'

interface AvatarUploaderProps {
  value?: string
  onChange: (base64: string | undefined) => void
  name?: string
  size?: 'md' | 'lg'
}

export const AvatarUploader: React.FC<AvatarUploaderProps> = ({
  value,
  onChange,
  name = '?',
  size = 'lg',
}) => {
  const { t } = useTranslation()
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const sizeClasses = {
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
  }

  const handleFile = async (file: File) => {
    setError(null)

    const validation = validateImage(file, 5)
    if (!validation.valid) {
      setError(validation.error || t('common.imageError.process'))
      return
    }

    setIsProcessing(true)

    try {
      const base64 = await resizeImage(file, 400, 400, 0.9)
      onChange(base64)
    } catch (err) {
      setError(t('common.imageError.process'))
    } finally {
      setIsProcessing(false)
    }
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange(undefined)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleClick = () => {
    if (!isProcessing) fileInputRef.current?.click()
  }

  const initial = name.charAt(0).toUpperCase()

  return (
    <div className="flex flex-col items-center space-y-3">
      <div className="relative group">
        <div
          onClick={handleClick}
          className={clsx(
            'relative rounded-full overflow-hidden bg-primary-100 dark:bg-primary-900 flex items-center justify-center cursor-pointer transition-all ring-4 ring-white dark:ring-gray-800 shadow-lg',
            sizeClasses[size],
            isProcessing && 'opacity-70'
          )}
        >
          {value ? (
            <img
              src={value}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-4xl font-bold text-primary-600 dark:text-primary-300">
              {initial}
            </span>
          )}

          {isProcessing && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          )}

          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Camera className="w-8 h-8 text-white" />
          </div>
        </div>

        {value && !isProcessing && (
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-1 -right-1 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
            title={t('profile.removeAvatar')}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleClick}
        disabled={isProcessing}
        className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400 font-medium disabled:opacity-50"
      >
        {value ? t('profile.changeAvatar') : t('profile.uploadAvatar')}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        className="hidden"
      />

      {error && (
        <div className="flex items-center space-x-1 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="w-3 h-3" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}