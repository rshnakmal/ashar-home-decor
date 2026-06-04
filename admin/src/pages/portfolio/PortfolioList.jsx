import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'

export default function PortfolioList() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [deleting, setDeleting] = useState(null)

  const fetchItems = async () => {
    try {
      const [portfolioRes, catRes] = await Promise.all([
        api.get('/portfolio/all'),
        api.get('/categories'),
      ])
      setItems(portfolioRes.data.data)
      setCategories(catRes.data.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchItems() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    setDeleting(id)
    try {
      await api.delete(`/portfolio/${id}`)
      setItems((prev) => prev.filter((i) => i.id !== id))
    } catch {
      alert('Delete failed')
    } finally {
      setDeleting(null)
    }
  }

  const handleToggle = async (item) => {
    try {
      const form = new FormData()
      form.append('isActive', String(!item.isActive))
      form.append('title', item.title)
      form.append('category', item.category)
      form.append('label', item.label)
      await api.put(`/portfolio/${item.id}`, form)
      setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, isActive: !i.isActive } : i))
    } catch {
      alert('Update failed')
    }
  }

  const filtered = filter === 'all' ? items : items.filter((i) => i.category === filter)

  const CATEGORY_LABELS = Object.fromEntries(categories.map((c) => [c.slug, c.name]))

  const categoryCounts = Object.keys(CATEGORY_LABELS).reduce((acc, cat) => {
    acc[cat] = items.filter((i) => i.category === cat).length
    return acc
  }, {})
  const activeCount = items.filter((i) => i.isActive).length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Portfolio</h1>
        <Link
          to="/portfolio/add"
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Item
        </Link>
      </div>

      {/* Category Stats */}
      {!loading && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-xl p-4 text-left border-2 transition-all ${
              filter === 'all'
                ? 'border-primary bg-primary/5'
                : 'border-gray-100 bg-white hover:border-gray-200'
            }`}
          >
            <div className="text-2xl font-bold text-gray-900">{items.length}</div>
            <div className="text-xs text-gray-500 mt-0.5">Total</div>
            <div className="text-xs text-green-600 mt-1">{activeCount} live</div>
          </button>

          {categories.map(({ slug: key, name: label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`rounded-xl p-4 text-left border-2 transition-all ${
                filter === key
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className="text-2xl font-bold text-gray-900">{categoryCounts[key]}</div>
              <div className="text-xs text-gray-500 mt-0.5 leading-tight">{label}</div>
            </button>
          ))}
        </div>
      )}

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', ...categories.map((c) => c.slug)].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === cat ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat === 'all' ? 'All' : CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <span className="material-symbols-outlined text-[48px] block mb-2">photo_library</span>
          No portfolio items yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {!item.isActive && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white text-xs font-semibold bg-black/60 px-3 py-1 rounded-full">Hidden</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {CATEGORY_LABELS[item.category]}
                </span>
                <h3 className="font-semibold text-gray-900 text-sm mt-1 mb-3 truncate">{item.title}</h3>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/portfolio/edit/${item.id}`}
                    className="flex-1 flex items-center justify-center gap-1 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[14px]">edit</span> Edit
                  </Link>
                  <button
                    onClick={() => handleToggle(item)}
                    className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      item.isActive
                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {item.isActive ? 'visibility' : 'visibility_off'}
                    </span>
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
