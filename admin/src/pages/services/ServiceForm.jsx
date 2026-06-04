import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'

const COMMON_ICONS = [
  'wallpaper', 'light', 'filter_frames', 'label', 'visibility',
  'format_paint', 'contact_page', 'roofing', 'campaign', 'design_services',
  'brush', 'palette', 'architecture', 'storefront', 'directions_car',
]

export default function ServiceForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const fileRef = useRef()

  const [form, setForm] = useState({
    title: '', description: '', icon: 'design_services', sortOrder: 0, isActive: true,
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [existingImage, setExistingImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) {
      api.get('/services/all').then(({ data }) => {
        const item = data.data.find((i) => i.id === Number(id))
        if (item) {
          setForm({ title: item.title, description: item.description, icon: item.icon, sortOrder: item.sortOrder, isActive: item.isActive })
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
    setLoading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('description', form.description)
      fd.append('icon', form.icon)
      fd.append('sortOrder', form.sortOrder)
      fd.append('isActive', String(form.isActive))
      if (imageFile) fd.append('image', imageFile)

      if (isEdit) {
        await api.put(`/services/${id}`, fd)
      } else {
        await api.post('/services', fd)
      }
      navigate('/services')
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
        <button onClick={() => navigate('/services')} className="text-gray-400 hover:text-gray-700">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Service' : 'Add Service'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

        {/* Image upload (optional) */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Image <span className="text-gray-400 font-normal normal-case">(optional — icon shown if no image)</span>
          </label>
          <div
            onClick={() => fileRef.current.click()}
            className={`relative border-2 border-dashed rounded-xl cursor-pointer transition-colors ${previewSrc ? 'border-gray-200' : 'border-gray-300 hover:border-primary'}`}
          >
            {previewSrc ? (
              <div className="relative">
                <img src={previewSrc} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 rounded-xl transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Click to change</span>
                </div>
              </div>
            ) : (
              <div className="h-36 flex flex-col items-center justify-center text-gray-400">
                <span className="material-symbols-outlined text-[40px] mb-2">add_photo_alternate</span>
                <span className="text-sm">Click to upload image</span>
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
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
            placeholder="e.g. 3D Wallpapers"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description *</label>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none"
            placeholder="Describe this service..."
          />
        </div>

        {/* Icon */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Icon — <a href="https://fonts.google.com/icons" target="_blank" rel="noreferrer" className="text-primary underline font-normal normal-case">Browse icons</a>
          </label>
          <div className="flex items-center gap-3 mb-3">
            <input
              value={form.icon}
              onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
              className="flex-1 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
              placeholder="e.g. wallpaper"
            />
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px' }}>
                {form.icon || 'design_services'}
              </span>
            </div>
          </div>
          {/* Quick picks */}
          <div className="flex flex-wrap gap-2">
            {COMMON_ICONS.map((ic) => (
              <button
                key={ic}
                type="button"
                onClick={() => setForm((p) => ({ ...p, icon: ic }))}
                className={`flex items-center gap-1 px-2 py-1 rounded text-xs border transition-colors ${form.icon === ic ? 'border-primary bg-red-50 text-primary' : 'border-gray-200 text-gray-500 hover:border-primary'}`}
              >
                <span className="material-symbols-outlined text-[16px]">{ic}</span>
                {ic}
              </button>
            ))}
          </div>
        </div>

        {/* Sort + Visibility */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sort Order</label>
            <input
              type="number"
              value={form.sortOrder}
              onChange={(e) => setForm((p) => ({ ...p, sortOrder: Number(e.target.value) }))}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Visibility</label>
            <select
              value={String(form.isActive)}
              onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.value === 'true' }))}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
            >
              <option value="true">Live (Visible)</option>
              <option value="false">Hidden</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/services')} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-lg font-semibold text-sm hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold text-sm disabled:opacity-60">
            {loading ? 'Saving...' : isEdit ? 'Update' : 'Add Service'}
          </button>
        </div>
      </form>
    </div>
  )
}
