import express from 'express'
import Quote from '../models/Quote.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

// POST /api/quotes — submit a new quote request
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' })
    }
    const quote = await Quote.create({ name, email, phone, service, message })
    res.status(201).json({ success: true, data: quote })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/quotes — list all quotes (admin use)
router.get('/', async (req, res) => {
  try {
    const quotes = await Quote.findAll({ order: [['createdAt', 'DESC']] })
    res.json({ success: true, data: quotes })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// PATCH /api/quotes/:id/status — update status (admin)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const quote = await Quote.findByPk(req.params.id)
    if (!quote) return res.status(404).json({ error: 'Not found' })
    quote.status = req.body.status
    await quote.save()
    res.json({ success: true, data: quote })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
