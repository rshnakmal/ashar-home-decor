import { useEffect, useState } from 'react'
import api from '../api/axios'

const STATUS_COLORS = {
  new: 'bg-red-100 text-red-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  quoted: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
}

const SERVICE_LABELS = {
  '3d-wallpapers': '3D Wallpapers',
  'led-sign-boards': 'LED Sign Boards',
  'wall-branding': 'Wall Branding',
  'ceiling-designs': 'Ceiling Designs',
  'vehicle-branding': 'Vehicle Branding',
  other: 'Other',
}

export default function Quotes() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.get('/quotes')
      .then(({ data }) => setQuotes(data.data))
      .finally(() => setLoading(false))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/quotes/${id}/status`, { status })
      setQuotes((prev) => prev.map((q) => q.id === id ? { ...q, status } : q))
      if (selected?.id === id) setSelected((prev) => ({ ...prev, status }))
    } catch {
      alert('Update failed')
    }
  }

  const filtered = quotes.filter((q) =>
    [q.name, q.email, q.phone, q.message].some((f) =>
      f?.toLowerCase().includes(search.toLowerCase())
    )
  )

  const fmt = (d) => new Date(d).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Quote Requests</h1>

      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
            placeholder="Search by name, email..."
          />
        </div>
        <span className="text-sm text-gray-500">{filtered.length} results</span>
      </div>

      <div className="flex gap-6">
        {/* Table */}
        <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="text-center py-16 text-gray-400">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">No quote requests yet.</div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Name', 'Service', 'Date', 'Status', ''].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((q) => (
                  <tr
                    key={q.id}
                    onClick={() => setSelected(q)}
                    className={`cursor-pointer hover:bg-gray-50 transition-colors ${selected?.id === q.id ? 'bg-red-50' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{q.name}</div>
                      <div className="text-gray-400 text-xs">{q.email}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{SERVICE_LABELS[q.service] || q.service}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{fmt(q.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[q.status]}`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="material-symbols-outlined text-gray-300 text-[18px]">chevron_right</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-80 bg-white rounded-xl border border-gray-100 shadow-sm p-5 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Detail</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-3 text-sm mb-4">
              <div><span className="text-gray-400">Name</span><p className="font-medium text-gray-900">{selected.name}</p></div>
              <div><span className="text-gray-400">Email</span><p className="text-gray-700">{selected.email}</p></div>
              <div><span className="text-gray-400">Phone</span><p className="text-gray-700">{selected.phone || '—'}</p></div>
              <div><span className="text-gray-400">Service</span><p className="text-gray-700">{SERVICE_LABELS[selected.service]}</p></div>
              <div><span className="text-gray-400">Message</span><p className="text-gray-700 whitespace-pre-wrap">{selected.message}</p></div>
              <div><span className="text-gray-400">Date</span><p className="text-gray-700">{fmt(selected.createdAt)}</p></div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Update Status</label>
              <div className="grid grid-cols-2 gap-2">
                {['new', 'contacted', 'quoted', 'completed'].map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selected.id, s)}
                    className={`py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${
                      selected.status === s
                        ? STATUS_COLORS[s] + ' ring-2 ring-offset-1 ring-current'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={`tel:${selected.phone}`}
                className="flex-1 flex items-center justify-center gap-1 bg-gray-100 text-gray-700 py-2 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">call</span> Call
              </a>
              <a
                href={`https://wa.me/${selected.phone?.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1 bg-[#25D366] text-white py-2 rounded-lg text-xs font-medium hover:opacity-90 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">chat</span> WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
