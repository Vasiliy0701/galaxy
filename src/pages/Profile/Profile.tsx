import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Mail,
  Shield,
  Calendar,
  Save,
  LogOut,
  Edit3,
  X,
  MapPin,
  Globe,
  Github,
  Twitter,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useArticles } from '../../hooks/useArticles'
import {
  Card,
  CardContent,
  CardHeader,
} from '../../components/common/Card/Card'
import { Button } from '../../components/common/Button/Button'
import { AvatarUploader } from '../../components/common/AvatarUploader/AvatarUploader'

const Profile: React.FC = () => {
  const { t } = useTranslation()
  const { user, logout, updateProfile, isLoading } = useAuth()
  const { articles } = useArticles()
  const navigate = useNavigate()

  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
    website: '',
    github: '',
    twitter: '',
    avatar: '',
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        github: user.github || '',
        twitter: user.twitter || '',
        avatar: user.avatar || '',
      })
    }
  }, [user])

  const handleEdit = () => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        github: user.github || '',
        twitter: user.twitter || '',
        avatar: user.avatar || '',
      })
    }
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const handleSave = async () => {
    if (!formData.name.trim()) return

    try {
      await updateProfile({
        name: formData.name.trim(),
        bio: formData.bio.trim() || undefined,
        location: formData.location.trim() || undefined,
        website: formData.website.trim() || undefined,
        github: formData.github.trim() || undefined,
        twitter: formData.twitter.trim() || undefined,
        avatar: formData.avatar || undefined,
      })
      setIsEditing(false)
    } catch {
      // обрабатывается в хуке
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  if (!user) return null

  const roleLabels: Record<string, string> = {
    admin: t('profile.admin'),
    editor: t('profile.editor'),
    user: t('profile.user'),
  }

  const myArticles = articles.filter((a) => a.author.id === user.id)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {t('profile.title')}
        </h1>
        {isEditing && (
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
              leftIcon={<X className="w-4 h-4" />}
            >
              {t('profile.cancel')}
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              loading={isLoading}
              leftIcon={<Save className="w-4 h-4" />}
            >
              {t('profile.save')}
            </Button>
          </div>
        )}
      </div>

      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="flex-shrink-0">
              {isEditing ? (
                <AvatarUploader
                  value={formData.avatar}
                  onChange={(base64) =>
                    setFormData({ ...formData, avatar: base64 || '' })
                  }
                  name={formData.name || user.name}
                />
              ) : (
                <div className="w-32 h-32 rounded-full overflow-hidden bg-primary-100 dark:bg-primary-900 flex items-center justify-center ring-4 ring-white dark:ring-gray-800 shadow-lg">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-primary-600 dark:text-primary-300">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex-1 text-center md:text-left w-full">
              {isEditing ? (
                <input
                  type="text"
                  className="input text-2xl font-bold"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  maxLength={50}
                  placeholder={t('profile.name')}
                />
              ) : (
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {user.name}
                </h2>
              )}

              {isEditing ? (
                <textarea
                  className="input resize-none mt-3"
                  rows={3}
                  placeholder={t('profile.bioPlaceholder')}
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  maxLength={300}
                />
              ) : (
                user.bio && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4 whitespace-pre-wrap">
                    {user.bio}
                  </p>
                )
              )}

              <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Shield className="w-4 h-4 flex-shrink-0" />
                  <span className="badge badge-primary">
                    {roleLabels[user.role] || user.role}
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>
                    {t('profile.memberSince')}{' '}
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {(isEditing || user.location) && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    {isEditing ? (
                      <input
                        type="text"
                        className="input"
                        placeholder={t('profile.locationPlaceholder')}
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        maxLength={100}
                      />
                    ) : (
                      <span>{user.location}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-2">
                {(isEditing || user.website) && (
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-sm">
                    <Globe className="w-4 h-4 flex-shrink-0 text-gray-400" />
                    {isEditing ? (
                      <input
                        type="url"
                        className="input"
                        placeholder="https://example.com"
                        value={formData.website}
                        onChange={(e) =>
                          setFormData({ ...formData, website: e.target.value })
                        }
                      />
                    ) : (
                      <a
                        href={user.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {user.website}
                      </a>
                    )}
                  </div>
                )}

                {(isEditing || user.github) && (
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-sm">
                    <Github className="w-4 h-4 flex-shrink-0 text-gray-400" />
                    {isEditing ? (
                      <input
                        type="text"
                        className="input"
                        placeholder="username"
                        value={formData.github}
                        onChange={(e) =>
                          setFormData({ ...formData, github: e.target.value })
                        }
                      />
                    ) : (
                      <a
                        href={`https://github.com/${user.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        @{user.github}
                      </a>
                    )}
                  </div>
                )}

                {(isEditing || user.twitter) && (
                  <div className="flex items-center justify-center md:justify-start space-x-2 text-sm">
                    <Twitter className="w-4 h-4 flex-shrink-0 text-gray-400" />
                    {isEditing ? (
                      <input
                        type="text"
                        className="input"
                        placeholder="username"
                        value={formData.twitter}
                        onChange={(e) =>
                          setFormData({ ...formData, twitter: e.target.value })
                        }
                      />
                    ) : (
                      <a
                        href={`https://twitter.com/${user.twitter}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        @{user.twitter}
                      </a>
                    )}
                  </div>
                )}
              </div>

              {!isEditing && (
                <div className="mt-6 flex justify-center md:justify-start">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleEdit}
                    leftIcon={<Edit3 className="w-4 h-4" />}
                  >
                    {t('profile.edit')}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title={t('profile.stats')} subtitle={t('profile.statsSubtitle')} />
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: t('profile.articles'),
                value: myArticles.length,
                color: 'text-primary-600',
              },
              {
                label: t('profile.views'),
                value: myArticles.reduce((s, a) => s + a.views, 0),
                color: 'text-green-600',
              },
              {
                label: t('profile.likes'),
                value: myArticles.reduce((s, a) => s + a.likes, 0),
                color: 'text-red-600',
              },
              {
                label: t('profile.commentsCount'),
                value: myArticles.reduce((s, a) => s + a.commentsCount, 0),
                color: 'text-purple-600',
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className={`text-3xl font-bold ${stat.color}`}>
                  {stat.value.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader
          title={t('profile.logout')}
          subtitle={t('profile.logoutSubtitle')}
        />
        <CardContent>
          <Button
            variant="danger"
            onClick={handleLogout}
            leftIcon={<LogOut className="w-5 h-5" />}
          >
            {t('profile.logoutButton')}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default Profile