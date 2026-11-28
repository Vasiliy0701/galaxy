/**
 * Проверка: является ли файл изображением
 */
export const isImageFile = (file: File): boolean => {
  return file.type.startsWith('image/')
}

/**
 * Проверка размера файла (в MB)
 */
export const isFileSizeValid = (file: File, maxSizeMB = 5): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return file.size <= maxSizeBytes
}

/**
 * Форматирование размера файла для отображения
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} Б`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`
  return `${(bytes / (1024 * 1024)).toFixed(2)} МБ`
}

/**
 * Конвертация файла в base64
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
    reader.readAsDataURL(file)
  })
}

/**
 * Ресайз изображения (для уменьшения размера перед отправкой)
 */
export const resizeImage = (
  file: File,
  maxWidth = 1200,
  maxHeight = 800,
  quality = 0.85
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img

        // Вычисляем новые размеры с сохранением пропорций
        if (width > maxWidth) {
          height = (height * maxWidth) / width
          width = maxWidth
        }
        if (height > maxHeight) {
          width = (width * maxHeight) / height
          height = maxHeight
        }

        // Рисуем на canvas
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('Canvas context не доступен'))
          return
        }

        ctx.drawImage(img, 0, 0, width, height)

        // Конвертируем в base64
        const base64 = canvas.toDataURL('image/jpeg', quality)
        resolve(base64)
      }

      img.onerror = () => reject(new Error('Ошибка загрузки изображения'))
      img.src = e.target?.result as string
    }
    reader.onerror = () => reject(new Error('Ошибка чтения файла'))
    reader.readAsDataURL(file)
  })
}

/**
 * Валидация изображения
 */
export interface ImageValidationResult {
  valid: boolean
  error?: string
}

export const validateImage = (
  file: File,
  maxSizeMB = 5
): ImageValidationResult => {
  if (!isImageFile(file)) {
    return { valid: false, error: 'Файл должен быть изображением' }
  }

  if (!isFileSizeValid(file, maxSizeMB)) {
    return {
      valid: false,
      error: `Размер файла не должен превышать ${maxSizeMB} МБ`,
    }
  }

  // Проверка поддерживаемых форматов
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Поддерживаются форматы: JPG, PNG, WEBP, GIF',
    }
  }

  return { valid: true }
}