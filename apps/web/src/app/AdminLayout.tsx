import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAdminAuthStore } from '../shared/store/adminAuth'

const NAV_ITEMS = [
  { to: '/admin', label: 'Заявки', end: true },
  { to: '/admin/portfolio', label: 'Портфолио' },
  { to: '/admin/services', label: 'Услуги' },
  { to: '/admin/schedule', label: 'Расписание' },
  { to: '/admin/settings', label: 'Настройки' },
]

// Shell for the protected /admin area (see RequireAdminAuth) — no bottom nav, that's
// a client-only concept. A small top bar carries admin navigation + logout instead.
export default function AdminLayout() {
  const navigate = useNavigate()
  const logout = useAdminAuthStore((state) => state.logout)

  return (
    <div className="min-h-dvh bg-transparent">
      <header className="sticky top-0 z-30 border-b border-[#9b6577]/15 bg-[#fffafb]/88 pt-[env(safe-area-inset-top)] shadow-[0_8px_30px_rgba(103,66,78,0.06)] backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 py-3.5 lg:px-6">
          <div>
            <span className="font-heading text-lg tracking-[-0.03em] text-heading">eksaal</span>
            <span className="ml-2 font-body text-[9px] uppercase tracking-[0.28em] text-accent">admin</span>
          </div>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/admin/login', { replace: true })
            }}
            className="flex items-center gap-1.5 font-body text-xs text-secondary"
          >
            <LogOut size={13} strokeWidth={1.5} />
            Выйти
          </button>
        </div>
        <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3 lg:px-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `shrink-0 rounded-full px-3.5 py-2 font-body text-xs transition-colors ${
                  isActive ? 'bg-heading text-white' : 'bg-surface/45 text-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <Outlet />
    </div>
  )
}
