import { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  const navigate = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) navigate('/login')
  }, [navigate])

  const user = JSON.parse(localStorage.getItem('adminUser') || '{}')

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
              {user.name?.[0]?.toUpperCase() || 'A'}
            </div>
            <span className="text-sm font-medium text-gray-700">{user.name || 'Admin'}</span>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
