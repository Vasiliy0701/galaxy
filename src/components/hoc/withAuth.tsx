import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { PageLoader } from '../common/Loader/Loader'
import toast from 'react-hot-toast'

interface WithAuthOptions {
  redirectTo?: string
  requireAuth?: boolean
  requiredRoles?: string[]
}

export const withAuth = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions = {}
) => {
  const {
    redirectTo = '/login',
    requireAuth = true,
    requiredRoles = [],
  } = options

  const ComponentWithAuth = (props: P) => {
    const { isAuthenticated, isLoading, user } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
      if (isLoading) return

      if (requireAuth && !isAuthenticated) {
        toast.error('Для доступа необходимо авторизоваться')
        navigate(redirectTo, {
          state: { from: location.pathname },
          replace: true,
        })
        return
      }

      if (
        requiredRoles.length > 0 &&
        user &&
        !requiredRoles.includes(user.role)
      ) {
        toast.error('Недостаточно прав для доступа')
        navigate('/404', { replace: true })
      }
    }, [isLoading, isAuthenticated, user, navigate, location, redirectTo, requireAuth, requiredRoles])

    if (isLoading) {
      return <PageLoader />
    }

    if (requireAuth && !isAuthenticated) {
      return null
    }

    if (requiredRoles.length > 0 && user && !requiredRoles.includes(user.role)) {
      return null
    }

    return <WrappedComponent {...props} />
  }

  ComponentWithAuth.displayName = `withAuth(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`

  return ComponentWithAuth
}