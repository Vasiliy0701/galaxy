import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const app = express()
// Render выдает свой порт. Без process.env.PORT сервер на Render не запустится.
const PORT = process.env.PORT || 3001

const JWT_SECRET = 'your-super-secret-jwt-key'

app.use(cors())
app.use(express.json({ limit: '10mb' }))

// ========== ТЕСТОВЫЙ МАРШРУТ ==========
// Этот маршрут нужен, чтобы проверить, что сервер вообще отвечает
app.get('/', (req, res) => {
  res.send('Galaxy Backend is running successfully!')
})

// ========== ПОЛЬЗОВАТЕЛИ ==========
const users = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Администратор',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    bio: 'Главный администратор платформы Galaxy. Люблю космос и хороший код. Пишу статьи о React и TypeScript.',
    location: 'Москва, Россия',
    website: 'https://galaxy.example.com',
    github: 'admin-galaxy',
    twitter: 'admin_galaxy',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Пользователь',
    password: bcrypt.hashSync('user123', 10),
    role: 'user',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
    bio: 'Начинающий разработчик. Изучаю React и TypeScript. Люблю чистый код.',
    location: 'Санкт-Петербург',
    github: 'user-dev',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
  {
    id: '3',
    email: 'editor@example.com',
    name: 'Редактор Иван',
    password: bcrypt.hashSync('editor123', 10),
    role: 'editor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Editor',
    bio: 'Редактор Galaxy Blog. Пишу о фронтенде, DevOps и архитектуре приложений.',
    location: 'Казань',
    website: 'https://ivan-dev.ru',
    twitter: 'editor_ivan',
    github: 'editor-ivan',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
  },
]

// ========== СТАТЬИ ==========
const articles = [
  {
    id: '1',
    title: 'Введение в React и TypeScript',
    description:
      'Полное руководство по началу работы с React и TypeScript для современных веб-приложений',
    content:
      '# Введение в React и TypeScript\n\nReact - это библиотека JavaScript для создания пользовательских интерфейсов.',
    author: users[0],
    category: 'React',
    tags: ['react', 'typescript', 'frontend'],
    likes: 42,
    views: 128,
    commentsCount: 2,
    isPublished: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    imageUrl: 'https://picsum.photos/seed/article1/800/400',
    readingTime: 8,
  },
  {
    id: '2',
    title: 'Tailwind CSS для быстрой разработки',
    description:
      'Как ускорить верстку с помощью утилитарных классов Tailwind CSS',
    content: '# Tailwind CSS\n\nUtility-first CSS фреймворк.',
    author: users[2],
    category: 'CSS',
    tags: ['tailwind', 'css', 'frontend'],
    likes: 28,
    views: 95,
    commentsCount: 1,
    isPublished: true,
    createdAt: '2024-01-16T14:30:00Z',
    updatedAt: '2024-01-16T14:30:00Z',
    imageUrl: 'https://picsum.photos/seed/article2/800/400',
    readingTime: 5,
  },
  {
    id: '3',
    title: 'Основы Zustand для управления состоянием',
    description:
      'Простое и эффективное управление состоянием в React-приложениях',
    content:
      '# Zustand\n\nМинималистичная библиотека для управления состоянием.',
    author: users[0],
    category: 'React',
    tags: ['zustand', 'state', 'react'],
    likes: 35,
    views: 210,
    commentsCount: 0,
    isPublished: true,
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z',
    imageUrl: 'https://picsum.photos/seed/article3/800/400',
    readingTime: 6,
  },
]

// Дополнительные статьи для пагинации
const extraTitles = [
  { title: 'Продвинутые хуки в React', category: 'React', tags: ['react', 'hooks', 'advanced'] },
  { title: 'TypeScript Utility Types', category: 'TypeScript', tags: ['typescript', 'types', 'advanced'] },
  { title: 'CSS Grid Layout', category: 'CSS', tags: ['css', 'grid', 'layout'] },
  { title: 'Vite для начинающих', category: 'Frontend', tags: ['vite', 'tooling', 'frontend'] },
  { title: 'Асинхронность в JS', category: 'JavaScript', tags: ['javascript', 'async', 'promises'] },
  { title: 'Node.js и Express', category: 'Backend', tags: ['nodejs', 'express', 'backend'] },
  { title: 'Тестирование с Vitest', category: 'Frontend', tags: ['testing', 'vitest', 'frontend'] },
  { title: 'Docker для фронтендеров', category: 'DevOps', tags: ['docker', 'devops', 'deploy'] },
  { title: 'React Query на практике', category: 'React', tags: ['react', 'react-query', 'state'] },
]

extraTitles.forEach((item, index) => {
  const articleNum = articles.length + 1
  const author = users[index % users.length]
  articles.push({
    id: String(articleNum),
    title: item.title,
    description: `Подробное руководство по теме "${item.title}". Практические примеры и лучшие практики.`,
    content: `# ${item.title}\n\nЭто демонстрационная статья.`,
    author,
    category: item.category,
    tags: item.tags,
    likes: Math.floor(Math.random() * 100),
    views: Math.floor(Math.random() * 1000),
    commentsCount: 0,
    isPublished: true,
    createdAt: new Date(Date.now() - index * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    imageUrl: `https://picsum.photos/seed/article${articleNum}/800/400`,
    readingTime: Math.floor(Math.random() * 15) + 3,
  })
})

// ========== КОММЕНТАРИИ ==========
const comments = [
  {
    id: '1',
    content: 'Отличная статья! Очень помогла разобраться с темой.',
    author: users[1],
    articleId: '1',
    parentId: null,
    likes: 5,
    isEdited: false,
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
    replies: [
      {
        id: '2',
        content: 'Согласен, автор молодец!',
        author: users[0],
        articleId: '1',
        parentId: '1',
        likes: 2,
        isEdited: false,
        createdAt: '2024-01-16T11:30:00Z',
        updatedAt: '2024-01-16T11:30:00Z',
        replies: [],
      },
    ],
  },
  {
    id: '3',
    content: 'Спасибо за подробное объяснение!',
    author: users[0],
    articleId: '2',
    parentId: null,
    likes: 3,
    isEdited: false,
    createdAt: '2024-01-17T09:00:00Z',
    updatedAt: '2024-01-17T09:00:00Z',
    replies: [],
  },
]

let commentIdCounter = 100

// ========== УТИЛИТЫ ==========
const generateTokens = (userId) => {
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '15m' })
  const refreshToken = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
  return { token, refreshToken }
}

const sanitizeUser = (user) => ({
  id: user.id,
  email: user.email,
  name: user.name,
  role: user.role,
  avatar: user.avatar,
  bio: user.bio,
  location: user.location,
  website: user.website,
  github: user.github,
  twitter: user.twitter,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
})

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ success: false, message: 'Требуется авторизация' })
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Недействительный токен' })
    }
    req.userId = user.userId
    next()
  })
}

// ========== ROUTES: AUTH ==========
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body

  const existingUser = users.find((u) => u.email === email)
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'Пользователь с таким email уже существует',
    })
  }

  const newUser = {
    id: String(users.length + 1),
    email,
    name,
    password: bcrypt.hashSync(password, 10),
    role: 'user',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
    bio: '',
    location: '',
    website: '',
    github: '',
    twitter: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  users.push(newUser)
  const { token, refreshToken } = generateTokens(newUser.id)

  res.json({
    success: true,
    message: 'Регистрация успешна',
    timestamp: new Date().toISOString(),
    data: {
      user: sanitizeUser(newUser),
      token,
      refreshToken,
    },
  })
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  const user = users.find((u) => u.email === email)

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({
      success: false,
      message: 'Неверный email или пароль',
    })
  }

  const { token, refreshToken } = generateTokens(user.id)

  res.json({
    success: true,
    message: 'Вход выполнен',
    timestamp: new Date().toISOString(),
    data: {
      user: sanitizeUser(user),
      token,
      refreshToken,
    },
  })
})

app.get('/api/auth/me', authenticate, (req, res) => {
  const user = users.find((u) => u.id === req.userId)
  if (!user) {
    return res.status(404).json({ success: false, message: 'Пользователь не найден' })
  }

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: sanitizeUser(user),
  })
})

app.post('/api/auth/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Выход выполнен',
    timestamp: new Date().toISOString(),
    data: {},
  })
})

// Обновление профиля
app.put('/api/auth/profile', authenticate, (req, res) => {
  const user = users.find((u) => u.id === req.userId)
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Пользователь не найден',
    })
  }

  const { name, bio, location, website, github, twitter, avatar } = req.body

  if (name !== undefined) user.name = name
  if (bio !== undefined) user.bio = bio
  if (location !== undefined) user.location = location
  if (website !== undefined) user.website = website
  if (github !== undefined) user.github = github
  if (twitter !== undefined) user.twitter = twitter
  if (avatar !== undefined) user.avatar = avatar

  user.updatedAt = new Date().toISOString()

  res.json({
    success: true,
    message: 'Профиль обновлён',
    timestamp: new Date().toISOString(),
    data: sanitizeUser(user),
  })
})

// ========== ROUTES: ARTICLES ==========
app.get('/api/articles', (req, res) => {
  const {
    page = 1,
    limit = 6,
    query,
    category,
    tags,
    sortBy = 'date',
    sortOrder = 'desc',
  } = req.query

  let filtered = [...articles]

  if (query && query.trim()) {
    const q = query.toLowerCase().trim()
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    )
  }

  if (category && category.trim()) {
    filtered = filtered.filter((a) => a.category === category)
  }

  if (tags && tags.trim()) {
    const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean)
    filtered = filtered.filter((a) => tagList.some((tag) => a.tags.includes(tag)))
  }

  const order = sortOrder === 'asc' ? 1 : -1
  filtered.sort((a, b) => {
    switch (sortBy) {
      case 'likes':
        return (a.likes - b.likes) * order
      case 'views':
        return (a.views - b.views) * order
      case 'title':
        return a.title.localeCompare(b.title, 'ru') * order
      case 'date':
      default:
        return (
          (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) *
          order
        )
    }
  })

  const pageNum = Math.max(1, parseInt(page))
  const limitNum = Math.max(1, Math.min(50, parseInt(limit)))
  const total = filtered.length
  const totalPages = Math.ceil(total / limitNum)
  const start = (pageNum - 1) * limitNum
  const end = start + limitNum

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: {
      items: filtered.slice(start, end),
      total,
      page: pageNum,
      limit: limitNum,
      totalPages,
      hasNext: pageNum < totalPages,
      hasPrev: pageNum > 1,
    },
  })
})

// ВАЖНО: categories и tags ДО :id
app.get('/api/articles/categories', (req, res) => {
  const categories = [...new Set(articles.map((a) => a.category))]
  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: categories,
  })
})

app.get('/api/articles/tags', (req, res) => {
  const tagCount = {}
  articles.forEach((a) => {
    a.tags.forEach((tag) => {
      tagCount[tag] = (tagCount[tag] || 0) + 1
    })
  })

  const tags = Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([tag]) => tag)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: tags,
  })
})

app.get('/api/articles/popular', (req, res) => {
  const popular = [...articles].sort((a, b) => b.views - a.views).slice(0, 5)
  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: popular,
  })
})

app.get('/api/articles/recent', (req, res) => {
  const recent = [...articles]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: recent,
  })
})

app.get('/api/articles/:id', (req, res) => {
  const article = articles.find((a) => a.id === req.params.id)
  if (!article) {
    return res.status(404).json({ success: false, message: 'Статья не найдена' })
  }

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: article,
  })
})

app.post('/api/articles', authenticate, (req, res) => {
  const { title, description, content, category, tags, imageUrl } = req.body
  const user = users.find((u) => u.id === req.userId)

  const finalImageUrl =
    imageUrl && imageUrl.trim()
      ? imageUrl
      : `https://picsum.photos/seed/article${articles.length + 1}/800/400`

  const newArticle = {
    id: String(articles.length + 1),
    title,
    description,
    content,
    author: sanitizeUser(user),
    category,
    tags: tags || [],
    likes: 0,
    views: 0,
    commentsCount: 0,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    imageUrl: finalImageUrl,
    readingTime: Math.ceil(content.split(' ').length / 200),
  }

  articles.push(newArticle)

  res.json({
    success: true,
    message: 'Статья создана',
    timestamp: new Date().toISOString(),
    data: newArticle,
  })
})

app.post('/api/articles/:id/like', (req, res) => {
  const article = articles.find((a) => a.id === req.params.id)
  if (!article) {
    return res.status(404).json({ success: false, message: 'Статья не найдена' })
  }

  article.likes += 1

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: article,
  })
})

app.post('/api/articles/:id/view', (req, res) => {
  const article = articles.find((a) => a.id === req.params.id)
  if (!article) {
    return res.status(404).json({ success: false, message: 'Статья не найдена' })
  }

  article.views += 1

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: article,
  })
})

// ========== ROUTES: COMMENTS ==========
app.get('/api/articles/:articleId/comments', (req, res) => {
  const { articleId } = req.params
  const articleComments = comments.filter((c) => c.articleId === articleId)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: articleComments,
  })
})

app.post('/api/articles/:articleId/comments', authenticate, (req, res) => {
  const { articleId } = req.params
  const { content, parentId = null } = req.body

  if (!content || !content.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Комментарий не может быть пустым',
    })
  }

  const user = users.find((u) => u.id === req.userId)

  const newComment = {
    id: String(++commentIdCounter),
    content: content.trim(),
    author: sanitizeUser(user),
    articleId,
    parentId,
    likes: 0,
    isEdited: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    replies: [],
  }

  if (parentId) {
    const findAndAddReply = (list) => {
      for (const c of list) {
        if (c.id === parentId) {
          if (!c.replies) c.replies = []
          c.replies.push(newComment)
          return true
        }
        if (c.replies && findAndAddReply(c.replies)) return true
      }
      return false
    }
    findAndAddReply(comments)
  } else {
    comments.push(newComment)
  }

  const article = articles.find((a) => a.id === articleId)
  if (article) article.commentsCount += 1

  res.json({
    success: true,
    message: 'Комментарий создан',
    timestamp: new Date().toISOString(),
    data: newComment,
  })
})

app.put('/api/comments/:id', authenticate, (req, res) => {
  const { id } = req.params
  const { content } = req.body

  if (!content || !content.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Комментарий не может быть пустым',
    })
  }

  const findComment = (list) => {
    for (const c of list) {
      if (c.id === id) return c
      if (c.replies) {
        const found = findComment(c.replies)
        if (found) return found
      }
    }
    return null
  }

  const comment = findComment(comments)
  if (!comment) {
    return res.status(404).json({ success: false, message: 'Комментарий не найден' })
  }

  if (comment.author.id !== req.userId) {
    const user = users.find((u) => u.id === req.userId)
    if (user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Нет прав для редактирования',
      })
    }
  }

  comment.content = content.trim()
  comment.isEdited = true
  comment.updatedAt = new Date().toISOString()

  res.json({
    success: true,
    message: 'Комментарий обновлён',
    timestamp: new Date().toISOString(),
    data: comment,
  })
})

app.delete('/api/comments/:id', authenticate, (req, res) => {
  const { id } = req.params

  const removeFromList = (list) => {
    const index = list.findIndex((c) => c.id === id)
    if (index !== -1) {
      list.splice(index, 1)
      return true
    }
    for (const c of list) {
      if (c.replies && removeFromList(c.replies)) return true
    }
    return false
  }

  removeFromList(comments)

  res.json({
    success: true,
    message: 'Комментарий удалён',
    timestamp: new Date().toISOString(),
    data: {},
  })
})

app.post('/api/comments/:id/like', (req, res) => {
  const { id } = req.params

  const findComment = (list) => {
    for (const c of list) {
      if (c.id === id) return c
      if (c.replies) {
        const found = findComment(c.replies)
        if (found) return found
      }
    }
    return null
  }

  const comment = findComment(comments)
  if (!comment) {
    return res.status(404).json({ success: false, message: 'Комментарий не найден' })
  }

  comment.likes += 1

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: comment,
  })
})

// ========== ROUTES: GLOBAL SEARCH ==========
app.get('/api/search', (req, res) => {
  const { q, limit = 5 } = req.query
  const limitNum = Math.max(1, Math.min(20, parseInt(limit)))

  if (!q || !q.trim()) {
    return res.json({
      success: true,
      message: 'OK',
      timestamp: new Date().toISOString(),
      data: {
        articles: [],
        authors: [],
        tags: [],
        total: 0,
      },
    })
  }

  const searchTerm = q.toLowerCase().trim()

  // Поиск статей
  const matchedArticles = articles
    .filter(
      (a) =>
        a.title.toLowerCase().includes(searchTerm) ||
        a.description.toLowerCase().includes(searchTerm) ||
        a.content.toLowerCase().includes(searchTerm) ||
        a.category.toLowerCase().includes(searchTerm) ||
        a.tags.some((t) => t.toLowerCase().includes(searchTerm))
    )
    .slice(0, limitNum)

  // Поиск авторов
  const matchedAuthors = users
    .filter(
      (u) =>
        u.name.toLowerCase().includes(searchTerm) ||
        u.email.toLowerCase().includes(searchTerm) ||
        (u.bio && u.bio.toLowerCase().includes(searchTerm))
    )
    .slice(0, limitNum)
    .map(sanitizeUser)

  // Поиск тегов
  const allTags = [...new Set(articles.flatMap((a) => a.tags))]
  const matchedTags = allTags
    .filter((t) => t.toLowerCase().includes(searchTerm))
    .slice(0, 10)

  const total =
    matchedArticles.length + matchedAuthors.length + matchedTags.length

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: {
      articles: matchedArticles,
      authors: matchedAuthors,
      tags: matchedTags,
      total,
    },
  })
})

// ========== ROUTES: USERS ==========
app.get('/api/users', (req, res) => {
  const authors = users.map(sanitizeUser)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: authors,
  })
})

app.get('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === req.params.id)

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Пользователь не найден',
    })
  }

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: sanitizeUser(user),
  })
})

app.get('/api/users/:id/stats', (req, res) => {
  const userId = req.params.id
  const userArticles = articles.filter((a) => a.author.id === userId)

  const totalViews = userArticles.reduce((sum, a) => sum + a.views, 0)
  const totalLikes = userArticles.reduce((sum, a) => sum + a.likes, 0)
  const totalComments = userArticles.reduce((sum, a) => sum + a.commentsCount, 0)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: {
      articlesCount: userArticles.length,
      totalViews,
      totalLikes,
      totalComments,
    },
  })
})

app.get('/api/users/:id/articles', (req, res) => {
  const userId = req.params.id
  const userArticles = articles
    .filter((a) => a.author.id === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: userArticles,
  })
})

// ========== ROUTES: ANALYTICS ==========
app.get('/api/analytics/overview', (req, res) => {
  const totalArticles = articles.length
  const totalViews = articles.reduce((sum, a) => sum + a.views, 0)
  const totalLikes = articles.reduce((sum, a) => sum + a.likes, 0)
  const totalComments = articles.reduce((sum, a) => sum + a.commentsCount, 0)
  const totalUsers = users.length

  const viewsGrowth = Math.floor(Math.random() * 40) - 10
  const likesGrowth = Math.floor(Math.random() * 30) - 5
  const commentsGrowth = Math.floor(Math.random() * 25) - 8

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: {
      totalArticles,
      totalViews,
      totalLikes,
      totalComments,
      totalUsers,
      viewsGrowth,
      likesGrowth,
      commentsGrowth,
    },
  })
})

app.get('/api/analytics/views-by-day', (req, res) => {
  const days = parseInt(req.query.days) || 30
  const data = []

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)

    const baseViews = 50 + Math.floor(Math.random() * 100)
    const trend = Math.floor((days - i) / 5)
    const weekend = date.getDay() === 0 || date.getDay() === 6 ? 0.7 : 1

    data.push({
      date: date.toISOString().split('T')[0],
      views: Math.floor((baseViews + trend * 10) * weekend),
      likes: Math.floor((baseViews / 5 + trend) * weekend),
      comments: Math.floor((baseViews / 15 + trend / 2) * weekend),
    })
  }

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data,
  })
})

app.get('/api/analytics/top-articles', (req, res) => {
  const limit = parseInt(req.query.limit) || 5

  const top = [...articles]
    .sort((a, b) => b.views - a.views)
    .slice(0, limit)
    .map((a) => ({
      id: a.id,
      title: a.title,
      views: a.views,
      likes: a.likes,
      category: a.category,
    }))

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: top,
  })
})

app.get('/api/analytics/categories', (req, res) => {
  const categoryMap = {}

  articles.forEach((a) => {
    if (!categoryMap[a.category]) {
      categoryMap[a.category] = {
        category: a.category,
        count: 0,
        views: 0,
        likes: 0,
      }
    }
    categoryMap[a.category].count += 1
    categoryMap[a.category].views += a.views
    categoryMap[a.category].likes += a.likes
  })

  const stats = Object.values(categoryMap).sort((a, b) => b.views - a.views)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: stats,
  })
})

app.get('/api/analytics/authors', (req, res) => {
  const limit = parseInt(req.query.limit) || 5
  const authorMap = {}

  articles.forEach((a) => {
    const authorId = a.author.id
    if (!authorMap[authorId]) {
      authorMap[authorId] = {
        authorId,
        authorName: a.author.name,
        authorAvatar: a.author.avatar,
        articlesCount: 0,
        totalViews: 0,
        totalLikes: 0,
      }
    }
    authorMap[authorId].articlesCount += 1
    authorMap[authorId].totalViews += a.views
    authorMap[authorId].totalLikes += a.likes
  })

  const stats = Object.values(authorMap)
    .sort((a, b) => b.totalViews - a.totalViews)
    .slice(0, limit)

  res.json({
    success: true,
    message: 'OK',
    timestamp: new Date().toISOString(),
    data: stats,
  })
})

// ========== HEALTH ==========
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'API работает',
    timestamp: new Date().toISOString(),
    data: { status: 'healthy' },
  })
})

// ИСПРАВЛЕНИЕ: Добавлено '0.0.0.0', чтобы Render мог достучаться до сервера
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Mock server running on port ${PORT}`)
  console.log(`📚 API: http://localhost:${PORT}/api`)
  console.log('')
  console.log('📋 Доступные endpoints:')
  console.log('  POST   /api/auth/register')
  console.log('  POST   /api/auth/login')
  console.log('  GET    /api/auth/me')
  console.log('  POST   /api/auth/logout')
  console.log('  PUT    /api/auth/profile')
  console.log('  GET    /api/articles')
  console.log('  GET    /api/articles/categories')
  console.log('  GET    /api/articles/tags')
  console.log('  GET    /api/articles/popular')
  console.log('  GET    /api/articles/recent')
  console.log('  GET    /api/articles/:id')
  console.log('  POST   /api/articles')
  console.log('  POST   /api/articles/:id/like')
  console.log('  POST   /api/articles/:id/view')
  console.log('  GET    /api/articles/:articleId/comments')
  console.log('  POST   /api/articles/:articleId/comments')
  console.log('  PUT    /api/comments/:id')
  console.log('  DELETE /api/comments/:id')
  console.log('  POST   /api/comments/:id/like')
  console.log('  GET    /api/search')
  console.log('  GET    /api/users')
  console.log('  GET    /api/users/:id')
  console.log('  GET    /api/users/:id/stats')
  console.log('  GET    /api/users/:id/articles')
  console.log('  GET    /api/analytics/overview')
  console.log('  GET    /api/analytics/views-by-day')
  console.log('  GET    /api/analytics/top-articles')
  console.log('  GET    /api/analytics/categories')
  console.log('  GET    /api/analytics/authors')
  console.log('  GET    /api/health')
})