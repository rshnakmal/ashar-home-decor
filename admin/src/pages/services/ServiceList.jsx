import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'

export default function ServiceList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)

  const fetchItems = async () => {
    try {
      const { data } = await api.get('/services/all')
      setItems(data.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchItems() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return
    setDeleting(id)
    try {
      await api.delete(`/services/${id}`)
      setItems((prev) => prev.filter((i) => i.id !== id))
    } catch {
      alert('Delete failed')
    } finally {
      setDeleting(null)
    }
  }

  const handleToggle = async (item) => {
    try {
      const fd = new FormData()
      fd.append('title', item.title)
      fd.append('description', item.description)
      fd.append('icon', item.icon)
      fd.append('isActive', String(!item.isActive))
      await api.put(`/services/${item.id}`, fd)
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, isActive: !i.isActive } : i))
    } catch {
      alert('Update failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
        <Link
          to="/services/add"
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Service
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <span className="material-symbols-outlined text-[48px] block mb-2">design_services</span>
          No services yet. Add your first service.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Image or Icon */}
              <div className="relative h-40 bg-gray-50 flex items-center justify-center overflow-hidden">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '56px' }}>
                    {item.icon || 'design_services'}
                  </span>
                )}
                {!item.isActive && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white text-xs font-semibold bg-black/60 px-3 py-1 rounded-full">Hidden</span>
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start gap-2 mb-1">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">{item.icon || 'design_services'}</span>
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight">{item.title}</h3>
                </div>
                <p className="text-xs text-gray-500 mb-4 line-clamp-2">{item.description}</p>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/services/edit/${item.id}`}
                    className="flex-1 flex items-center justify-center gap-1 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">edit</span> Edit
                  </Link>
                  <button
                    onClick={() => handleToggle(item)}
                    className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      item.isActive ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">{item.isActive ? 'visibility' : 'visibility_off'}</span>
                    {item.isActive ? 'Live' : 'Hidden'}
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleting === item.id}
                    className="flex items-center justify-center bg-red-50 text-red-600 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
