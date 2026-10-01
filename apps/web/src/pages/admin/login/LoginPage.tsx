import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useAdminAuthStore } from '../../../shared/store/adminAuth'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const loginAdmin = useAdminAuthStore((state) => state.loginAdmin)

  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setSubmitting] = useState(false)

  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/admin'

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const result = await loginAdmin(login.trim(), password)
      if (!result.success) {
        setError(result.error ?? 'Неверный логин или пароль')
        return
      }
      navigate(redirectTo, { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-transparent px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xs"
      >
        <div className="mb-10 flex flex-col items-center gap-2">
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full border border-[#9b6577]/20 bg-surface/60 shadow-sm">
            <Lock size={18} strokeWidth={1.5} className="text-accent" />
          </div>
          <p className="font-heading text-3xl tracking-[-0.05em] text-heading">eksaal</p>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-secondary">
            Вход для мастера
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <p className="mb-2 font-body text-xs text-secondary">Логин</p>
            <input
              type="text"
              value={login}
              onChange={(event) => setLogin(event.target.value)}
              autoComplete="username"
              className="w-full rounded-2xl border border-[#9b6577]/15 bg-white/55 px-4 py-3.5 font-body text-sm text-text shadow-sm focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <p className="mb-2 font-body text-xs text-secondary">Пароль</p>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="w-full rounded-2xl border border-[#9b6577]/15 bg-white/55 px-4 py-3.5 font-body text-sm text-text shadow-sm focus:border-accent focus:outline-none"
            />
          </div>

          {error && <p className="font-body text-xs text-red-400/80">{error}</p>}

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.97 }}
            className="mt-4 w-full rounded-full bg-heading px-8 py-4 font-body text-xs font-medium uppercase tracking-[0.2em] text-white shadow-[0_12px_30px_rgba(53,35,41,0.2)] disabled:opacity-60"
          >
            {isSubmitting ? 'Проверяем…' : 'Войти'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
