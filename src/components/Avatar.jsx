import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useSpring, useTransform, useReducedMotion } from 'motion/react'
import { HandWaving } from '@phosphor-icons/react'

// Shared interactive avatar: floats, tilts to cursor, draggable, tap = next message.
export function Avatar({ messages, mx, my, name, className = '', bubbleClassName = '' }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    setN(0)
    const t = setTimeout(() => setN((v) => (v === 0 ? 1 : v)), 4800)
    return () => clearTimeout(t)
  }, [messages])

  const spring = { stiffness: 110, damping: 16 }
  const rx = useSpring(useTransform(my, [-1, 1], [5, -5]), spring)
  const ry = useSpring(useTransform(mx, [-1, 1], [-7, 7]), spring)
  const m = messages[n % messages.length]

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        <motion.div
          key={n}
          className={`absolute left-[8%] top-0 z-10 flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-sm font-semibold text-black shadow-[0_1px_2px_rgba(10,10,10,.15),0_8px_20px_rgba(10,10,10,.18)] sm:text-base ${bubbleClassName}`}
          initial={{ opacity: 0, scale: 0.85, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
          transition={{ type: 'spring', duration: 0.45, bounce: 0, delay: n === 0 ? 1.55 : 0 }}
        >
          {m.wave && (
            <motion.span
              className="origin-bottom-right text-black"
              animate={reduce ? {} : { rotate: [0, 18, -8, 18, -4, 0] }}
              transition={{ duration: 1.4, delay: 1.3, repeat: 2, repeatDelay: 0.8 }}
            >
              <HandWaving size={20} weight="bold" />
            </motion.span>
          )}
          {m.text}
        </motion.div>
      </AnimatePresence>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
        animate={reduce ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-14"
      >
        <motion.img
          src="/avatar.png"
          alt={name}
          draggable={false}
          drag
          dragSnapToOrigin
          dragElastic={0.3}
          whileDrag={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onTap={() => setN((v) => (v + 1) % messages.length)}
          className="w-full cursor-grab select-none active:cursor-grabbing"
          style={{ touchAction: 'none' }}
        />
      </motion.div>
    </div>
  )
}
