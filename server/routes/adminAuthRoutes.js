import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

const router = express.Router()
const SECRET = process.env.JWT_SECRET || 'ashar_secret_2024'

// POST /api/admin/register (run once to create first admin)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const exists = await Admin.findOne({ where: { email } })
    if (exists) return res.status(400).json({ error: 'Email already registered' })
    const hashed = await bcrypt.hash(password, 10)
    const admin = await Admin.create({ name, email, password: hashed })
    res.status(201).json({ success: true, data: { id: admin.id, name: admin.name, email: admin.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const admin = await Admin.findOne({ where: { email } })
    if (!admin) return res.status(401).json({ error: 'Invalid credentials' })
    const valid = await bcrypt.compare(password, admin.password)
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ id: admin.id, email: admin.email, name: admin.name }, SECRET, { expiresIn: '7d' })
    res.json({ success: true, token, admin: { id: admin.id, name: admin.name, email: admin.email } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
