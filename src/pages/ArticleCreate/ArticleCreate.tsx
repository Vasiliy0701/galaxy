import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Save, X, FileText, Tag, Eye } from 'lucide-react'
import { useArticles } from '../../hooks/useArticles'
import {
  Card,
  CardContent,
  CardHeader,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { ImageUploader } from '../../components/common/ImageUploader/ImageUploader'

const CATEGORIES = [
  'React',
  'TypeScript',
  'CSS',
  'JavaScript',
  'Node.js',
  'Frontend',
  'Backend',
  'DevOps',
]

const ArticleCreate: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { createArticle } = useArticles()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'React',
    tagsInput: '',
    imageUrl: '',
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleImageChange = (base64: string | undefined) => {
    setFormData((prev) => ({
      ...prev,
      imageUrl: base64 || '',
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const tags = formData.tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      await createArticle({
        title: formData.title,
        description: formData.description,
        content: formData.content,
        category: formData.category,
        tags,
        imageUrl: formData.imageUrl || undefined,
      } as any)

      navigate('/articles')
    } catch (error) {
      // обрабатывается в хуке
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t('create.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {t('create.subtitle')}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            leftIcon={<Eye className="w-4 h-4" />}
          >
            {showPreview ? t('create.hidePreview') : t('create.preview')}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/articles')}
            leftIcon={<X className="w-4 h-4" />}
          >
            {t('create.cancel')}
          </Button>
        </div>
      </div>

      {showPreview && formData.title && (
        <Card>
          <CardHeader
            title={t('create.preview')}
            subtitle={t('create.asReadersSee')}
          />
          <CardContent>
            <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              {formData.imageUrl && (
                <div className="h-48 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <img
                    src={formData.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <span className="badge badge-primary text-xs mb-2 inline-block">
                  {formData.category}
                </span>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {formData.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {formData.description}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader
          title={t('create.infoTitle')}
          subtitle={t('create.infoSubtitle')}
        />

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <ImageUploader
              value={formData.imageUrl}
              onChange={handleImageChange}
              label={t('create.cover')}
              hint={t('create.coverHint')}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('create.titleLabel')}{' '}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="title"
                  className="input pl-10"
                  placeholder={t('create.titlePlaceholder')}
                  value={formData.title}
                  onChange={handleChange}
                  required
                  minLength={5}
                  maxLength={200}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {formData.title.length}/200 {t('create.characters')}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('create.descriptionLabel')}{' '}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                className="input resize-none"
                rows={3}
                placeholder={t('create.descriptionPlaceholder')}
                value={formData.description}
                onChange={handleChange}
                required
                minLength={20}
                maxLength={500}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {formData.description.length}/500 {t('create.characters')}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('create.categoryLabel')}{' '}
                <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                className="input"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('create.tagsLabel')}
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="tagsInput"
                  className="input pl-10"
                  placeholder={t('create.tagsPlaceholder')}
                  value={formData.tagsInput}
                  onChange={handleChange}
                />
              </div>
              {formData.tagsInput && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tagsInput
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag, i) => (
                      <span key={i} className="badge badge-primary text-xs">
                        #{tag}
                      </span>
                    ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('create.contentLabel')}{' '}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                name="content"
                className="input resize-none font-mono text-sm"
                rows={15}
                placeholder={t('create.contentPlaceholder')}
                value={formData.content}
                onChange={handleChange}
                required
                minLength={50}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {formData.content.length} {t('create.characters')} ·{' '}
                {t('create.readingTime')}:{' '}
                {Math.ceil(formData.content.split(' ').length / 200)}{' '}
                {t('article.minRead')}
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/articles')}
              >
                {t('create.cancel')}
              </Button>
              <Button
                type="submit"
                loading={isSubmitting}
                leftIcon={<Save className="w-5 h-5" />}
              >
                {t('create.publish')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default ArticleCreate