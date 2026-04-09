import { useState } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.theme === 'dark' || 
             (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
    return false
  })

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const roleColors = {
    passenger: 'bg-blue-100 text-blue-800',
    staff: 'bg-green-100 text-green-800',
    inspector: 'bg-orange-100 text-orange-800',
    admin: 'bg-red-100 text-red-800'
  }

const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['passenger', 'staff', 'inspector', 'admin'] },
    // Passenger
    { path: '/passenger/purchase', label: 'Mua Vé', icon: '🎫', roles: ['passenger', 'admin'] },
    { path: '/passenger/tickets', label: 'Vé Của Tôi', icon: '📱', roles: ['passenger', 'admin'] },
    { path: '/passenger/topup', label: 'Nạp Tiền', icon: '💳', roles: ['passenger', 'admin'] },
    { path: '/passenger/transactions', label: 'Lịch Sử', icon: '📈', roles: ['passenger', 'admin'] },
    // Staff
    { path: '/metro/validate', label: 'Validate Ticket', icon: '✅', roles: ['staff', 'admin'] },
    // Inspector
    { path: '/metro/inspection', label: 'Manual Inspection', icon: '🔍', roles: ['inspector', 'admin'] },
    { path: '/inspector/violations', label: 'Vi Phạm', icon: '⚠️', roles: ['inspector', 'admin'] },
    // Admin
    { path: '/admin/users', label: 'Quản Lý User', icon: '👥', roles: ['admin'] },
    { path: '/admin/stations', label: 'Quản Lý Trạm', icon: '🚉', roles: ['admin'] },
    { path: '/admin/reports', label: 'Báo Cáo', icon: '📊', roles: ['admin'] }
  ]

  const filteredMenuItems = menuItems.filter(
    item => item.roles.includes(user?.role)
  )

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark'
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.theme = 'light'
    }
  }, [isDark])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 px-4 border-b">
            <h1 className="text-xl font-bold text-blue-600">Metro Ticket</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
            {filteredMenuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="w-5 mr-3 opacity-70">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}

          </nav>

          {/* User Info */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${roleColors[user?.role] || 'bg-gray-100'}`}>
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between h-16 px-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md lg:hidden hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex items-center gap-4 ml-auto">
              <span className="text-sm text-gray-600 hidden sm:block">
                Welcome, {user?.name}
              </span>
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Toggle dark mode"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
