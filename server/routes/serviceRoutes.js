import express from 'express'
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary'
import Service from '../models/Service.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    /\.(jpg|jpeg|png|webp|svg)$/i.test(file.originalname) ? cb(null, true) : cb(new Error('Images only'))
  },
})

function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'ashar-services', transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
      (err, result) => err ? reject(err) : resolve(result)
    )
    stream.end(buffer)
  })
}

// PUBLIC — active services
router.get('/', async (req, res) => {
  try {
    const items = await Service.findAll({
      where: { isActive: true },
      order: [['sortOrder', 'ASC'], ['createdAt', 'ASC']],
    })
    res.json({ success: true, data: items })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — all services
router.get('/all', authMiddleware, async (req, res) => {
  try {
    const items = await Service.findAll({ order: [['sortOrder', 'ASC'], ['createdAt', 'ASC']] })
    res.json({ success: true, data: items })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — create
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, description, icon, sortOrder, isActive } = req.body
    let imageUrl = null
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer)
      imageUrl = result.secure_url
    }
    const item = await Service.create({
      title, description,
      icon: icon || 'design_services',
      imageUrl,
      sortOrder: sortOrder || 0,
      isActive: isActive !== 'false',
    })
    res.status(201).json({ success: true, data: item })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — update
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const item = await Service.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Not found' })
    const { title, description, icon, sortOrder, isActive } = req.body
    if (req.file) {
      if (item.imageUrl) {
        const publicId = item.imageUrl.split('/').slice(-2).join('/').replace(/\.[^.]+$/, '')
        await cloudinary.uploader.destroy(publicId).catch(() => {})
      }
      const result = await uploadToCloudinary(req.file.buffer)
      item.imageUrl = result.secure_url
    }
    item.title       = title       ?? item.title
    item.description = description ?? item.description
    item.icon        = icon        ?? item.icon
    item.sortOrder   = sortOrder   ?? item.sortOrder
    item.isActive    = isActive !== undefined ? isActive !== 'false' : item.isActive
    await item.save()
    res.json({ success: true, data: item })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ADMIN — delete
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await Service.findByPk(req.params.id)
    if (!item) return res.status(404).json({ error: 'Not found' })
    if (item.imageUrl) {
      const publicId = item.imageUrl.split('/').slice(-2).join('/').replace(/\.[^.]+$/, '')
      await cloudinary.uploader.destroy(publicId).catch(() => {})
    }
    await item.destroy()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
