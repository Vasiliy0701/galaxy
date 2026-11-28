import { useState, useCallback } from 'react'
import { authApi } from '../api/auth'
import { LoginData, RegisterData, User } from '../types'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    user,
    token,
    isAuthenticated,
    setUser,
    setToken,
    setAuthenticated,
    logout: storeLogout,
  } = useAuthStore()

  const login = useCallback(
    async (data: LoginData) => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await authApi.login(data)

        setUser(response.user)
        setToken(response.token)
        setAuthenticated(true)

        localStorage.setItem('access_token', response.token)
        localStorage.setItem('user_data', JSON.stringify(response.user))

        toast.success(`Добро пожаловать, ${response.user.name}!`)
      } catch (err: any) {
        const errorMessage = err.response?.data?.message || 'Ошибка при входе'
        setError(errorMessage)
        toast.error(errorMessage)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [setUser, setToken, setAuthenticated]
  )

  const register = useCallback(
    async (data: RegisterData) => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await authApi.register(data)

        setUser(response.user)
        setToken(response.token)
        setAuthenticated(true)

        localStorage.setItem('access_token', response.token)
        localStorage.setItem('user_data', JSON.stringify(response.user))

        toast.success('Регистрация успешна!')
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.message || 'Ошибка при регистрации'
        setError(errorMessage)
        toast.error(errorMessage)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [setUser, setToken, setAuthenticated]
  )

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      storeLogout()
      toast.success('Вы вышли из системы')
    }
  }, [storeLogout])

  const updateProfile = useCallback(
    async (data: Partial<User>): Promise<User | null> => {
      if (!user) {
        toast.error('Пользователь не авторизован')
        return null
      }

      setIsLoading(true)

      try {
        const updatedUser = await authApi.updateProfile(data)

        setUser(updatedUser)
        localStorage.setItem('user_data', JSON.stringify(updatedUser))

        toast.success('Профиль обновлён')
        return updatedUser
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.message || 'Ошибка при обновлении профиля'
        toast.error(errorMessage)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    [user, setUser]
  )

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
  }
}