import express from 'express'
import Category from '../models/Category.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

const DEFAULT_CATEGORIES = [
  { name: 'Wallpapers', slug: 'wallpapers' },
  { name: 'Sign Boards', slug: 'signboards' },
  { name: 'Office Advertising', slug: 'office' },
  { name: 'Shop Advertising', slug: 'shop' },
  { name: 'Ceiling Designs', slug: 'ceiling' },
  { name: 'Vehicle Advertising', slug: 'vehicle' },
]

export async function seedCategories() {
  const count = await Category.count()
  if (count === 0) {
    await Category.bulkCreate(DEFAULT_CATEGORIES)
    console.log('Default categories seeded')
  }
}

// PUBLIC — GET all
router.get('/', async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [['name', 'ASC']] })
    res.json({ success: true, data: categories })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — POST create
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body
    const slug = name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    const exists = await Category.findOne({ where: { slug } })
    if (exists) return res.status(400).json({ error: 'Category already exists' })
    const category = await Category.create({ name: name.trim(), slug })
    res.status(201).json({ success: true, data: category })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — PUT update
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id)
    if (!category) return res.status(404).json({ error: 'Not found' })
    const { name } = req.body
    category.name = name.trim()
    await category.save()
    res.json({ success: true, data: category })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — DELETE
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id)
    if (!category) return res.status(404).json({ error: 'Not found' })
    await category.destroy()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
