import { useState } from 'react'
import { Bell, ChevronDown, UserCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function ProfileDropdown() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="glass flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold"
      >
        <UserCircle2 className="h-4 w-4" />
        Alex Carter
        <ChevronDown className="h-4 w-4" />
      </button>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute right-0 z-20 mt-2 w-48 rounded-xl p-2"
        >
          <button className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
            <Bell className="h-4 w-4" /> Notifications
          </button>
          <button className="w-full rounded-lg px-2 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
            Profile Settings
          </button>
          <button className="w-full rounded-lg px-2 py-2 text-left text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
            Logout
          </button>
        </motion.div>
      ) : null}
    </div>
  )
}
