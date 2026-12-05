import express from 'express'

const app = express()
const PORT = process.env.PORT || 3001

app.get('/', (req, res) => {
  res.send('УРА! Сервер работает!')
})

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API работает' })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Тестовый сервер запущен на порту ${PORT}`)
})