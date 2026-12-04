import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

export function ContactSection({ content: c }) {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [spinCount, setSpinCount] = useState(0)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 120, damping: 18 }
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), spring)
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), spring)

  const handlePointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  const handlePointerLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(c.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${c.email}`
    }
  }

  const orderedLinks = [...c.links].sort((a, b) => (a.label === 'LinkedIn' ? -1 : b.label === 'LinkedIn' ? 1 : 0))

  return (
    <footer
      id="contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[28px] bg-ink px-6 pt-10 text-paper sm:px-10 sm:pt-14"
    >
      {/* Vertical 12-column architectural grid matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,transparent 1px 8.333%)' }}
      />

      <div className="relative z-10 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
        {/* Left: Clean Editorial Contact */}
        <div className="flex flex-col justify-between pb-8 sm:pb-10">
          <div>
            <h2 className="text-[clamp(2.5rem,5.8vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              Got a project?
            </h2>
            <p className="mt-4 text-base text-paper/60 sm:text-lg">
              I’m taking on new work.
            </p>

            <a
              href={`mailto:${c.email}`}
              onClick={() => copyEmail()}
              className="mt-8 inline-block break-all text-[clamp(1.35rem,2.8vw,2.15rem)] font-normal tracking-[-0.025em] text-paper underline decoration-paper/40 underline-offset-[10px] transition-colors duration-200 hover:decoration-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure"
            >
              {c.email}
            </a>
          </div>

          <div className="mt-16 sm:mt-24">
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
              {orderedLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    {...ext}
                    className="group inline-flex items-center gap-1.5 text-lg font-bold tracking-tight text-paper transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure sm:text-xl"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight
                      size={16}
                      weight="bold"
                      className="opacity-75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-xs text-paper/45">
              © {new Date().getFullYear()} {c.name}
            </p>
          </div>
        </div>

        {/* Right: Dithered Interactive Portrait + Speech Bubble */}
        <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-end md:mx-0 md:ml-auto">
          <div className="relative z-20 mb-3">
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="copied"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_8px_24px_rgba(0,0,0,.35)]"
                >
                  Copied to clipboard.
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-paper"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="prompt"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-2xl bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_8px_24px_rgba(0,0,0,.35)]"
                >
                  Write me anytime.{' '}
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="cursor-pointer font-bold text-azure hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure"
                  >
                    Click
                  </button>{' '}
                  and it’s copied.
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-paper"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            style={reduce ? {} : { rotateX: rx, rotateY: ry, transformPerspective: 800 }}
            animate={reduce ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[82%] sm:w-[88%]"
          >
            <motion.img
              src="/avatar.png"
              alt={c.name}
              draggable={false}
              drag={!reduce}
              dragSnapToOrigin
              dragElastic={0.25}
              whileDrag={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              animate={reduce ? {} : { rotate: spinCount * 360 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              onTap={() => setSpinCount((n) => n + 1)}
              className="w-full cursor-grab select-none drop-shadow-[0_0_1px_rgba(250,250,245,0.35)] active:cursor-grabbing"
              style={{ touchAction: 'none' }}
            />
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
