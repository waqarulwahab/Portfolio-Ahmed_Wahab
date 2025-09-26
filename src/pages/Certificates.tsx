import { useEffect, useState } from 'react'
import { CERTIFICATES } from '../data/certificates'
import { motion, AnimatePresence } from 'framer-motion'

export default function Certificates() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const close = () => setOpenIndex(null)
  const next = () => setOpenIndex((i) => (i === null ? 0 : (i + 1) % CERTIFICATES.length))
  const prev = () => setOpenIndex((i) => (i === null ? 0 : (i - 1 + CERTIFICATES.length) % CERTIFICATES.length))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openIndex === null) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIndex])

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-semibold">Certificates</h2>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((c, idx) => (
          <motion.figure
            key={c.image}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/40 cursor-zoom-in"
            onClick={() => setOpenIndex(idx)}
          >
            <img src={c.image} alt={c.title} className="h-56 w-full object-cover" loading="lazy" />
            <figcaption className="p-3 text-sm text-neutral-300">{c.title}</figcaption>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="relative max-h-[85vh] w-full max-w-5xl"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={CERTIFICATES[openIndex].image}
                alt={CERTIFICATES[openIndex].title}
                className="mx-auto max-h-[80vh] w-auto rounded-md"
              />
              <div className="mt-3 text-center text-neutral-200">
                {CERTIFICATES[openIndex].title}
              </div>

              <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
                <button
                  className="pointer-events-auto rounded bg-neutral-900/70 px-3 py-2 text-sm text-neutral-200 ring-1 ring-white/10 hover:bg-neutral-800"
                  onClick={prev}
                >
                  ← Prev
                </button>
                <button
                  className="pointer-events-auto rounded bg-neutral-900/70 px-3 py-2 text-sm text-neutral-200 ring-1 ring-white/10 hover:bg-neutral-800"
                  onClick={next}
                >
                  Next →
                </button>
              </div>

              <button
                className="absolute right-2 top-2 rounded bg-neutral-900/70 px-3 py-1.5 text-sm text-neutral-200 ring-1 ring-white/10 hover:bg-neutral-800"
                onClick={close}
              >
                Close ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
