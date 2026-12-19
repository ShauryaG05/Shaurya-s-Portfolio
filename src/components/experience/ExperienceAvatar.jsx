import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { GitBranch, LockKey, ThumbsUp } from '@phosphor-icons/react'

function AvatarAccessory({ type }) {
  if (type === 'glasses') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 120 36"
        className="pointer-events-none absolute left-[35%] top-[33%] w-[26%] drop-shadow-xs"
      >
        <rect x="4" y="6" width="44" height="24" rx="6" fill="none" stroke="#16384f" strokeWidth="4" />
        <rect x="72" y="6" width="44" height="24" rx="6" fill="none" stroke="#16384f" strokeWidth="4" />
        <line x1="48" y1="16" x2="72" y2="16" stroke="#16384f" strokeWidth="4" />
      </svg>
    )
  }

  if (type === 'visor') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 120 36"
        className="pointer-events-none absolute left-[35%] top-[33%] w-[26%]"
      >
        <rect x="4" y="6" width="44" height="24" rx="6" fill="rgba(48,102,228,0.28)" stroke="#3066e4" strokeWidth="4" />
        <rect x="72" y="6" width="44" height="24" rx="6" fill="rgba(48,102,228,0.28)" stroke="#3066e4" strokeWidth="4" />
        <line x1="48" y1="16" x2="72" y2="16" stroke="#3066e4" strokeWidth="4" />
      </svg>
    )
  }

  if (type === 'shades') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 120 36"
        className="pointer-events-none absolute left-[35%] top-[33%] w-[26%]"
      >
        <rect x="4" y="6" width="46" height="24" rx="6" fill="#0a0a0a" stroke="#0a0a0a" strokeWidth="3" />
        <rect x="70" y="6" width="46" height="24" rx="6" fill="#0a0a0a" stroke="#0a0a0a" strokeWidth="3" />
        <line x1="50" y1="14" x2="70" y2="14" stroke="#0a0a0a" strokeWidth="4" />
        <line x1="12" y1="22" x2="26" y2="10" stroke="rgba(250,250,245,0.45)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="78" y1="22" x2="92" y2="10" stroke="rgba(250,250,245,0.45)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (type === 'cap') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 160 64"
        className="pointer-events-none absolute left-[28%] top-[7%] w-[44%] drop-shadow-sm"
      >
        <path d="M22 44 C26 14, 130 14, 136 44 Z" fill="#3066e4" />
        <path d="M16 42 Q84 30 150 45 Q138 54 106 49 Q52 44 16 42 Z" fill="#16384f" />
      </svg>
    )
  }

  if (type === 'pin') {
    return (
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[18%] left-[44%] grid size-7 place-items-center rounded-full bg-butter text-ink shadow-md"
      >
        <GitBranch size={15} weight="bold" />
      </span>
    )
  }

  if (type === 'lock') {
    return (
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[18%] left-[44%] grid size-7 place-items-center rounded-full bg-ink text-paper shadow-md"
      >
        <LockKey size={15} weight="bold" />
      </span>
    )
  }

  return null
}

export function PersistentAvatarStage({ chapter, visible }) {
  const reduce = useReducedMotion()

  return (
    <div
      aria-hidden={!visible}
      className="pointer-events-none sticky top-0 z-20 hidden h-0 overflow-visible lg:block"
    >
      <div className="relative mx-auto h-[100dvh] max-w-[1160px] overflow-hidden">
        <AnimatePresence>
          {visible && (
            <motion.div
              key="persistent-avatar"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.94 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.85 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="absolute bottom-6 right-4 flex w-[235px] flex-col items-center"
            >
              {/* Speech Bubble */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: reduce ? 0 : 0.22 }}
                  className="relative mb-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-center text-xs font-semibold leading-snug text-ink shadow-[0_10px_28px_rgba(10,10,10,.22)]"
                >
                  {chapter.speech}
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-b border-r border-ink/10 bg-paper"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Portrait + Non-destructive CSS/SVG overlay */}
              <motion.div
                animate={reduce ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full"
              >
                <img
                  src="/avatar.png"
                  alt="Shaurya Gupta"
                  draggable={false}
                  className="w-full select-none drop-shadow-[0_12px_24px_rgba(10,10,10,.28)]"
                />
                <AvatarAccessory type={chapter.avatarAccessory} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Mobile/Tablet inline avatar (shown below title/mockup so avatar stays visible on small screens)
export function InlineChapterAvatar({ chapter }) {
  return (
    <div className="flex items-center gap-3 lg:hidden">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-current/20 bg-paper shadow-md">
        <img
          src="/avatar.png"
          alt="Shaurya Gupta"
          draggable={false}
          className="size-full origin-[50%_22%] scale-[1.85] object-cover object-[50%_10%]"
        />
        <AvatarAccessory type={chapter.avatarAccessory} />
      </div>
      <div className="rounded-2xl border border-ink/10 bg-paper px-3.5 py-2 text-xs font-semibold leading-snug text-ink shadow-md">
        {chapter.speech}
      </div>
    </div>
  )
}

// Chapter 6 shrunk circular badge in the bottom-left corner
export function WrapupAvatarBadge({ speech }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <div className="size-14 overflow-hidden rounded-full border-2 border-ink/15 bg-paper shadow-[0_8px_24px_rgba(10,10,10,.16)]">
          <img
            src="/avatar.png"
            alt="Shaurya Gupta"
            draggable={false}
            className="size-full origin-[50%_22%] scale-[1.9] object-cover object-[50%_10%]"
          />
        </div>
        <span
          aria-hidden
          className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-butter text-ink shadow-sm"
        >
          <ThumbsUp size={13} weight="bold" />
        </span>
      </div>
      <div className="rounded-full border border-ink/12 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-[0_4px_14px_rgba(10,10,10,.08)] sm:text-sm">
        {speech}
      </div>
    </div>
  )
}
