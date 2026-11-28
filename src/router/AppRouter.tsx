import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { PageLoader } from '../components/common/Loader/Loader'
import { withAuth } from '../components/hoc/withAuth'

const Home = lazy(() => import('../pages/Home/Home'))
const Articles = lazy(() => import('../pages/Articles/Articles'))
const ArticleDetail = lazy(() => import('../pages/ArticleDetail/ArticleDetail'))
const ArticleCreate = lazy(() => import('../pages/ArticleCreate/ArticleCreate'))
const Login = lazy(() => import('../pages/Login/Login'))
const Register = lazy(() => import('../pages/Register/Register'))
const Profile = lazy(() => import('../pages/Profile/Profile'))
const Bookmarks = lazy(() => import('../pages/Bookmarks/Bookmarks'))
const Subscriptions = lazy(
  () => import('../pages/Subscriptions/Subscriptions')
)
const Author = lazy(() => import('../pages/Author/Author'))
const Analytics = lazy(() => import('../pages/Analytics/Analytics'))
const NotFound = lazy(() => import('../pages/NotFound/NotFound'))

const ProtectedArticleCreate = withAuth(ArticleCreate)
const ProtectedProfile = withAuth(Profile)
const ProtectedBookmarks = withAuth(Bookmarks)
const ProtectedSubscriptions = withAuth(Subscriptions)
const ProtectedAnalytics = withAuth(Analytics, {
  requiredRoles: ['admin', 'editor'],
})

export const AppRouter = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="articles" element={<Articles />} />
          <Route path="articles/new" element={<ProtectedArticleCreate />} />
          <Route path="articles/:id" element={<ArticleDetail />} />
          <Route path="authors/:id" element={<Author />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="profile" element={<ProtectedProfile />} />
          <Route path="bookmarks" element={<ProtectedBookmarks />} />
          <Route
            path="subscriptions"
            element={<ProtectedSubscriptions />}
          />
          <Route path="analytics" element={<ProtectedAnalytics />} />
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}