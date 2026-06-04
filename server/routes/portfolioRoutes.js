import express from 'express'
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary'
import PortfolioItem from '../models/PortfolioItem.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    /\.(jpg|jpeg|png|webp)$/i.test(file.originalname) ? cb(null, true) : cb(new Error('Images only'))
  },
})

function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'ashar-portfolio', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
      (err, result) => err ? reject(err) : resolve(result)
    )
    stream.end(buffer)
  })
}

// PUBLIC — GET all active portfolio items
router.get('/', async (req, res) => {
  try {
    const items = await PortfolioItem.findAll({
      where: { isActive: true },
      order: [['sortOrder', 'ASC'], ['createdAt', 'DESC']],
    })
    res.json({ success: true, data: items })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — GET all items (including inactive)
router.get('/all', authMiddleware, async (req, res) => {
  try {
    const items = await PortfolioItem.findAll({ order: [['sortOrder', 'ASC'], ['createdAt', 'DESC']] })
    res.json({ success: true, data: items })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — POST create
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, category, label, sortOrder } = req.body
    if (!req.file) return res.status(400).json({ error: 'Image is required' })
    const { secure_url: imageUrl } = await uploadToCloudinary(req.file.buffer)
    const item = await PortfolioItem.create({ title, category, label, imageUrl, sortOrder: sortOrder || 0 })
    res.status(201).json({ success: true, data: item })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — PUT update
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const item = await PortfolioItem.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    const { title, category, label, isActive, sortOrder } = req.body
    if (req.file) {
      if (item.imageUrl) {
        const publicId = item.imageUrl.split('/').slice(-2).join('/').replace(/\.[^.]+$/, '')
        await cloudinary.uploader.destroy(publicId).catch(() => {})
      }
      const { secure_url } = await uploadToCloudinary(req.file.buffer)
      item.imageUrl = secure_url
    }
    item.title = title ?? item.title
    item.category = category ?? item.category
    item.label = label ?? item.label
    item.isActive = isActive !== undefined ? isActive === 'true' : item.isActive
    item.sortOrder = sortOrder ?? item.sortOrder
    await item.save()
    res.json({ success: true, data: item })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — DELETE
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await PortfolioItem.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    if (item.imageUrl) {
      const publicId = item.imageUrl.split('/').slice(-2).join('/').replace(/\.[^.]+$/, '')
      await cloudinary.uploader.destroy(publicId).catch(() => {})
    }
    await item.destroy()
    res.json({ success: true, message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
