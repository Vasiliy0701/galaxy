import React, { useState, useRef, DragEvent, ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Upload,
  X,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { Button } from '../Button/Button'
import {
  fileToBase64,
  formatFileSize,
  resizeImage,
  validateImage,
} from '../../../utils/imageUtils'
import clsx from 'clsx'

interface ImageUploaderProps {
  value?: string
  onChange: (base64: string | undefined) => void
  maxSizeMB?: number
  maxWidth?: number
  maxHeight?: number
  label?: string
  hint?: string
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  maxSizeMB = 5,
  maxWidth = 1200,
  maxHeight = 800,
  label,
  hint,
}) => {
  const { t } = useTranslation()
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fileInfo, setFileInfo] = useState<{
    name: string
    size: number
  } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setError(null)

    const validation = validateImage(file, maxSizeMB)
    if (!validation.valid) {
      setError(validation.error || t('common.imageError.process'))
      return
    }

    setIsProcessing(true)
    setFileInfo({ name: file.name, size: file.size })

    try {
      const base64 = await resizeImage(file, maxWidth, maxHeight, 0.85)
      onChange(base64)
    } catch (err) {
      try {
        const base64 = await fileToBase64(file)
        onChange(base64)
      } catch {
        setError(t('common.imageError.process'))
      }
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = () => {
    onChange(undefined)
    setFileInfo(null)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleClick = () => {
    if (!isProcessing) fileInputRef.current?.click()
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label || t('create.cover')}
      </label>

      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <img src={value} alt="Preview" className="w-full h-48 object-cover" />

          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClick}
              className="bg-white/90 hover:bg-white"
            >
              {t('common.replace')}
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={handleRemove}
              leftIcon={<X className="w-4 h-4" />}
            >
              {t('common.remove')}
            </Button>
          </div>

          {fileInfo && (
            <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
              {fileInfo.name} · {formatFileSize(fileInfo.size)}
            </div>
          )}
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={clsx(
            'relative border-2 border-dashed rounded-lg p-8 transition-all cursor-pointer',
            isDragging
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-500',
            isProcessing && 'pointer-events-none opacity-70'
          )}
        >
          {isProcessing ? (
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-primary-600 mx-auto mb-3 animate-spin" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t('common.processing')}
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div
                className={clsx(
                  'w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 transition-colors',
                  isDragging
                    ? 'bg-primary-100 dark:bg-primary-900/50'
                    : 'bg-gray-100 dark:bg-gray-700'
                )}
              >
                {isDragging ? (
                  <Upload className="w-7 h-7 text-primary-600" />
                ) : (
                  <ImageIcon className="w-7 h-7 text-gray-400" />
                )}
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {hint || t('create.coverHint')}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t('common.imageHint', { size: maxSizeMB })}
              </p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleInputChange}
            className="hidden"
          />
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-start space-x-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}
    </div>
  )
}