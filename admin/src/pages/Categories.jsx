import { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [newName, setNewName] = useState('')
  const [adding, setAdding] = useState(false)
  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [error, setError] = useState('')

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories')
      setCategories(data.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCategories() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    setAdding(true)
    setError('')
    try {
      const { data } = await api.post('/categories', { name: newName.trim() })
      setCategories((prev) => [...prev, data.data].sort((a, b) => a.name.localeCompare(b.name)))
      setNewName('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add category')
    } finally {
      setAdding(false)
    }
  }

  const handleEdit = async (id) => {
    if (!editName.trim()) return
    setSaving(true)
    setError('')
    try {
      const { data } = await api.put(`/categories/${id}`, { name: editName.trim() })
      setCategories((prev) => prev.map((c) => c.id === id ? data.data : c))
      setEditId(null)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this category? Portfolio items with this category will still exist.')) return
    setDeleting(id)
    try {
      await api.delete(`/categories/${id}`)
      setCategories((prev) => prev.filter((c) => c.id !== id))
    } catch {
      setError('Failed to delete')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <span className="text-sm text-gray-400">{categories.length} total</span>
      </div>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Add New Category
        </label>
        <div className="flex gap-3">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Floor Designs"
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
          />
          <button
            type="submit"
            disabled={adding || !newName.trim()}
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            {adding ? 'Adding...' : 'Add'}
          </button>
        </div>
        {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
      </form>

      {/* List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No categories yet.</div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {categories.map((cat) => (
              <li key={cat.id} className="flex items-center gap-3 px-5 py-3.5">
                <span className="material-symbols-outlined text-[18px] text-gray-300">label</span>

                {editId === cat.id ? (
                  <input
                    autoFocus
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEdit(cat.id)}
                    className="flex-1 border border-primary rounded-lg px-3 py-1.5 text-sm focus:outline-none"
                  />
                ) : (
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-800">{cat.name}</span>
                    <span className="ml-2 text-xs text-gray-400 font-mono">{cat.slug}</span>
                  </div>
                )}

                {editId === cat.id ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(cat.id)}
                      disabled={saving}
                      className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-60"
                    >
                      {saving ? '...' : 'Save'}
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditId(cat.id); setEditName(cat.name); setError('') }}
                      className="text-gray-400 hover:text-primary transition-colors p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      disabled={deleting === cat.id}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
