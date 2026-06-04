import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import sequelize from './db.js'
import quoteRoutes from './routes/quoteRoutes.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import adminAuthRoutes from './routes/adminAuthRoutes.js'
import serviceRoutes from './routes/serviceRoutes.js'
import categoryRoutes, { seedCategories } from './routes/categoryRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:4000']

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

// Routes
app.use('/api/quotes', quoteRoutes)
app.use('/api/portfolio', portfolioRoutes)
app.use('/api/admin', adminAuthRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/categories', categoryRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Ashar Home Decor API is running' })
})

sequelize
  .authenticate()
  .then(() => {
    console.log('PostgreSQL connected')
    return sequelize.sync({ alter: true })
  })
  .then(() => seedCategories())
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message)
    process.exit(1)
  })
