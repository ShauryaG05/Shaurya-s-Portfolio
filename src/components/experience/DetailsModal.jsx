import { useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { X } from '@phosphor-icons/react'

export function DetailsModal({ chapter, onClose }) {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!chapter) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chapter, onClose])

  return (
    <AnimatePresence>
      {chapter && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-ink/10 bg-paper p-6 text-ink shadow-[0_24px_60px_rgba(10,10,10,.28)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-azure">
                  {chapter.number} / {chapter.name}
                </p>
                <h3 id="exp-details-title" className="mt-1.5 text-2xl font-bold tracking-tight">
                  {chapter.details.heading}
                </h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close details"
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
              {chapter.details.summary}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-ink/10 pt-4">
              {chapter.details.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink/85">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-azure" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
