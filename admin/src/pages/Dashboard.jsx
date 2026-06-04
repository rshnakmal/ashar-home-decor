import { useEffect, useState } from 'react'
import api from '../api/axios'

export default function Dashboard() {
  const [stats, setStats] = useState({ portfolio: 0, quotes: 0, newQuotes: 0 })

  useEffect(() => {
    Promise.all([
      api.get('/portfolio/all').catch(() => ({ data: { data: [] } })),
      api.get('/quotes').catch(() => ({ data: { data: [] } })),
    ]).then(([portfolioRes, quotesRes]) => {
      const portfolio = portfolioRes.data.data || []
      const quotes = quotesRes.data.data || []
      setStats({
        portfolio: portfolio.length,
        quotes: quotes.length,
        newQuotes: quotes.filter((q) => q.status === 'new').length,
      })
    })
  }, [])

  const cards = [
    { label: 'Portfolio Items', value: stats.portfolio, icon: 'photo_library', color: 'bg-blue-50 text-blue-600' },
    { label: 'Total Quotes', value: stats.quotes, icon: 'mark_email_unread', color: 'bg-green-50 text-green-600' },
    { label: 'New Quotes', value: stats.newQuotes, icon: 'notification_important', color: 'bg-red-50 text-red-600' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mb-4`}>
              <span className="material-symbols-outlined">{c.icon}</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{c.value}</div>
            <div className="text-sm text-gray-500 mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-gray-700 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/portfolio/add" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
            <span className="material-symbols-outlined text-[18px]">add_photo_alternate</span>
            Add Portfolio Item
          </a>
          <a href="/quotes" className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
            <span className="material-symbols-outlined text-[18px]">inbox</span>
            View Quote Requests
          </a>
        </div>
      </div>
    </div>
  )
}
