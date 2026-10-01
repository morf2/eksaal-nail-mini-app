import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { CalendarPlus, Home, Image, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

const items: NavItem[] = [
  { to: '/', label: 'Главная', icon: Home },
  { to: '/gallery', label: 'Работы', icon: Image },
  { to: '/booking', label: 'Запись', icon: CalendarPlus },
  { to: '/profile', label: 'Профиль', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(env(safe-area-inset-bottom)+0.65rem)]">
      <ul className="mx-auto flex max-w-md items-center justify-between rounded-[1.6rem] border border-[#b98797]/20 bg-[#fffafb]/90 px-2 shadow-[0_18px_50px_rgba(99,55,70,0.14)] backdrop-blur-2xl">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to} className="relative flex-1">
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-2 py-3 text-[10px] transition-colors ${
                  isActive ? 'text-accent' : 'text-secondary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="bottom-nav-indicator"
                      className="absolute top-1 h-1 w-1 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                  <Icon size={19} strokeWidth={isActive ? 1.8 : 1.35} />
                  <span className="font-body">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
