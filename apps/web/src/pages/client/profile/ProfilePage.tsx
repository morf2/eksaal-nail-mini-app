import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Pencil } from 'lucide-react'
import { useAdminBookingsStore } from '../../../shared/store/adminBookings'
import { useClientProfileStore } from '../../../shared/store/clientProfile'
import { getTelegramUser } from '../../../shared/telegram'
import { extractSubscriberDigits, formatRussianPhone } from '../../../shared/phone'
import PhoneInput from '../../../components/PhoneInput'
import ClientBookingCard from '../../../components/ClientBookingCard'

export default function ProfilePage() {
  const telegramUser = useMemo(() => getTelegramUser(), [])

  const bookings = useAdminBookingsStore((state) => state.bookings)
  const updateStatus = useAdminBookingsStore((state) => state.updateStatus)

  const displayNameOverride = useClientProfileStore((state) => state.displayName)
  const phoneOverride = useClientProfileStore((state) => state.phone)
  const setDisplayName = useClientProfileStore((state) => state.setDisplayName)
  const setPhone = useClientProfileStore((state) => state.setPhone)

  const myBookings = useMemo(
    () => bookings.filter((booking) => booking.telegramId === telegramUser.telegramId),
    [bookings, telegramUser.telegramId],
  )
  // Active vs history is purely status-based here (unlike the admin archive, which also
  // hides past-dated bookings) — "Мои записи" should always show a still-open request
  // even if its date has technically passed, until the master resolves it.
  const activeBookings = useMemo(
    () =>
      myBookings
        .filter((booking) => booking.status === 'PENDING' || booking.status === 'CONFIRMED')
        .sort((a, b) => (a.date === b.date ? (a.startTime < b.startTime ? -1 : 1) : a.date < b.date ? -1 : 1)),
    [myBookings],
  )
  const historyBookings = useMemo(
    () =>
      myBookings
        .filter((booking) => booking.status === 'COMPLETED' || booking.status === 'CANCELLED' || booking.status === 'NO_SHOW')
        .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1)),
    [myBookings],
  )

  const mostRecentPhone = myBookings[0]?.phone ?? null
  const name = displayNameOverride ?? telegramUser.clientName ?? 'Клиент'
  const phoneDigits = phoneOverride ?? extractSubscriberDigits(mostRecentPhone ?? '')

  const [isEditing, setEditing] = useState(false)
  const [nameDraft, setNameDraft] = useState(name)
  const [phoneDraft, setPhoneDraft] = useState(phoneDigits)

  const startEditing = () => {
    setNameDraft(name)
    setPhoneDraft(phoneDigits)
    setEditing(true)
  }

  const saveEditing = () => {
    if (nameDraft.trim()) setDisplayName(nameDraft.trim())
    setPhone(phoneDraft)
    setEditing(false)
  }

  return (
    <div className="px-5 pb-32 pt-[calc(env(safe-area-inset-top)+2rem)] lg:px-8">
      <p className="mb-3 font-body text-[10px] uppercase tracking-[0.28em] text-accent">Личный кабинет</p>
      <h1 className="mb-7 font-heading text-4xl leading-none text-heading">Профиль</h1>

      <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-[#9b6577]/15 bg-gradient-to-br from-[#f2dbe0] to-[#ecd0d7] p-6 shadow-[0_18px_50px_rgba(103,66,78,0.11)]">
        <span className="pointer-events-none absolute -right-3 -top-9 font-heading text-[8rem] leading-none text-white/30">e</span>
        <div className="mb-4 flex items-center gap-4">
          {telegramUser.photoUrl ? (
            <img src={telegramUser.photoUrl} alt="" className="h-14 w-14 rounded-full object-cover" />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#80505f]/20 bg-white/45 font-heading text-2xl text-heading shadow-sm">
              {name.charAt(0).toUpperCase()}
            </div>
          )}

          {!isEditing ? (
            <div className="min-w-0 flex-1">
              <p className="truncate font-heading text-xl text-heading">{name}</p>
              {telegramUser.telegramUsername && (
                <p className="font-body text-sm text-secondary">{telegramUser.telegramUsername}</p>
              )}
              <p className="font-body text-sm text-secondary">
                {phoneDigits ? formatRussianPhone(phoneDigits) : 'Телефон не указан'}
              </p>
            </div>
          ) : (
            <p className="flex-1 font-body text-sm text-text/50">Редактирование контактов</p>
          )}

          {!isEditing && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={startEditing}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#80505f]/15 bg-white/35 text-heading"
              aria-label="Редактировать"
            >
              <Pencil size={14} strokeWidth={1.5} />
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 overflow-hidden"
            >
              <div>
                <p className="mb-2 font-body text-xs text-secondary">Имя</p>
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(event) => setNameDraft(event.target.value)}
                  className="w-full rounded-2xl border border-[#80505f]/15 bg-white/55 px-4 py-3 font-body text-sm text-text focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <p className="mb-2 font-body text-xs text-secondary">Телефон</p>
                <PhoneInput value={phoneDraft} onChange={setPhoneDraft} />
              </div>

              <div className="flex gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={saveEditing}
                  className="flex-1 rounded-full bg-heading px-4 py-3 font-body text-xs font-medium uppercase tracking-[0.1em] text-white"
                >
                  Сохранить
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setEditing(false)}
                  className="flex-1 rounded-full border border-[#80505f]/20 px-4 py-3 font-body text-xs text-secondary"
                >
                  Отмена
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-body text-xs uppercase tracking-[0.2em] text-secondary">
          Мои записи
        </h2>
        {activeBookings.length === 0 ? (
          <div className="rounded-[1.6rem] border border-dashed border-[#9b6577]/25 bg-white/35 px-5 py-7 text-center">
            <p className="font-heading text-lg text-heading">Пока без записей</p>
            <p className="mt-1 font-body text-xs text-secondary">Выберите услугу и удобное время.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {activeBookings.map((booking) => (
                <ClientBookingCard
                  key={booking.id}
                  booking={booking}
                  onCancel={(id) => updateStatus(id, 'CANCELLED')}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 font-body text-xs uppercase tracking-[0.2em] text-secondary">
          История
        </h2>
        {historyBookings.length === 0 ? (
          <p className="font-body text-sm text-secondary">Здесь появятся завершённые и отменённые записи.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {historyBookings.map((booking) => (
              <ClientBookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
