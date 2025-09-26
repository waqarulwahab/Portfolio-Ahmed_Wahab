import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkBase = 'px-2 py-1 rounded text-sm font-medium'

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
        <Link to="/" className="text-lg font-bold text-white hover:text-primary-300 transition-colors">
          Ahmed Wahab
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? 'bg-primary-500/15 text-primary-300' : 'text-neutral-300 hover:text-neutral-100'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </div>

        <button
          className="inline-flex items-center justify-center rounded md:hidden p-1 text-neutral-300 hover:text-neutral-100"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <HiX size={18} /> : <HiMenu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-neutral-950/80 backdrop-blur md:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-2">
              <div className="flex flex-col gap-1">
                {navItems.map((n) => (
                  <NavLink
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `${linkBase} ${isActive ? 'bg-primary-500/15 text-primary-300' : 'text-neutral-300 hover:text-neutral-100'}`
                    }
                  >
                    {n.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
