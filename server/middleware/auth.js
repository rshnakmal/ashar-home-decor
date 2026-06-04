import jwt from 'jsonwebtoken'

export default function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'No token provided' })
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET || 'ashar_secret_2024')
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
