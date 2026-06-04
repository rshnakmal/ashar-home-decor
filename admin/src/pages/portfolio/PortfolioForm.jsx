import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'

export default function PortfolioForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const fileRef = useRef()

  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    title: '',
    category: '',
    label: '',
    sortOrder: 0,
    isActive: true,
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [existingImage, setExistingImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/categories').then(({ data }) => {
      setCategories(data.data)
      if (!isEdit && data.data.length > 0) {
        setForm((p) => ({ ...p, category: data.data[0].slug }))
      }
    })
  }, [isEdit])

  useEffect(() => {
    if (isEdit) {
      api.get('/portfolio/all').then(({ data }) => {
        const item = data.data.find((i) => i.id === Number(id))
        if (item) {
          setForm({
            title: item.title,
            category: item.category,
            label: item.label,
            sortOrder: item.sortOrder,
            isActive: item.isActive,
          })
          setExistingImage(item.imageUrl)
        }
      })
    }
  }, [id, isEdit])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isEdit && !imageFile) { setError('Please select an image'); return }
    setLoading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('category', form.category)
      fd.append('label', form.label)
      fd.append('sortOrder', form.sortOrder)
      fd.append('isActive', String(form.isActive))
      if (imageFile) fd.append('image', imageFile)

      if (isEdit) {
        await api.put(`/portfolio/${id}`, fd)
      } else {
        await api.post('/portfolio', fd)
      }
      navigate('/portfolio')
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  const previewSrc = imagePreview || existingImage

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/portfolio')} className="text-gray-400 hover:text-gray-700 transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Item' : 'Add Portfolio Item'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

        {/* Image upload */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Image *</label>
          <div
            onClick={() => fileRef.current.click()}
            className={`relative border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
              previewSrc ? 'border-gray-200' : 'border-gray-300 hover:border-primary'
            }`}
          >
            {previewSrc ? (
              <div className="relative">
                <img src={previewSrc} alt="Preview" className="w-full h-56 object-cover rounded-xl" />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 rounded-xl transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Click to change</span>
                </div>
              </div>
            ) : (
              <div className="h-40 flex flex-col items-center justify-center text-gray-400">
                <span className="material-symbols-outlined text-[40px] mb-2">add_photo_alternate</span>
                <span className="text-sm">Click to upload image</span>
                <span className="text-xs mt-1">JPG, PNG, WEBP — max 5MB</span>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Title *</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
            placeholder="e.g. Modern Geometric Lounge"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Category *</label>
          <select
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
          >
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </div>

        {/* Label */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Display Label *</label>
          <input
            required
            value={form.label}
            onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
            placeholder="e.g. Wallpapers"
          />
        </div>

        {/* Sort Order + Active */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sort Order</label>
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Visibility</label>
            <select
              value={String(form.isActive)}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.value === 'true' }))}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
            >
              <option value="true">Live (Visible)</option>
              <option value="false">Hidden</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/portfolio')}
            className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold text-sm hover:bg-primary-dark transition-colors disabled:opacity-60"
          >
            {loading ? 'Saving...' : isEdit ? 'Update' : 'Add Item'}
          </button>
        </div>
      </form>
    </div>
  )
}
