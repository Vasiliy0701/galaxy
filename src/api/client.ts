import axios from 'axios'
import toast from 'react-hot-toast'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Добавляем токен к каждому запросу
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Обработка ошибок ответа
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 400:
          toast.error(data.message || 'Некорректный запрос')
          break
        case 401:
          toast.error('Требуется авторизация')
          localStorage.removeItem('access_token')
          localStorage.removeItem('user_data')
          break
        case 403:
          toast.error('Доступ запрещен')
          break
        case 404:
          toast.error('Ресурс не найден')
          break
        case 500:
          toast.error('Внутренняя ошибка сервера')
          break
        default:
          toast.error(data.message || 'Произошла ошибка')
      }
    } else if (error.request) {
      // ⚠️ ИСПРАВЛЕНИЕ: Убрали toast.error, чтобы не было спама, пока Render просыпается
      // toast.error('Нет ответа от сервера');
      console.warn('Нет ответа от сервера (сервер, возможно, просыпается)');
    }

    return Promise.reject(error)
  }
)