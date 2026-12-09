import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export function TextFlowSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const textRef = useRef(null)

  const [bounds, setBounds] = useState({ startX: 1440, endX: -2400 })

  const measure = useCallback(() => {
    const stage = stageRef.current
    const text = textRef.current
    if (!stage || !text) return

    const stageWidth = stage.clientWidth
    const textWidth = text.scrollWidth
    setBounds({
      startX: stageWidth + 24,
      endX: -(textWidth + 24),
    })
  }, [])

  useLayoutEffect(() => {
    if (reduce) return
    measure()
  }, [measure, reduce])

  useEffect(() => {
    if (reduce) return

    let active = true
    const onUpdate = () => {
      if (active) measure()
    }

    const ro = new ResizeObserver(onUpdate)
    if (stageRef.current) ro.observe(stageRef.current)
    if (textRef.current) ro.observe(textRef.current)

    window.addEventListener('resize', onUpdate)
    document.fonts?.ready?.then(onUpdate)

    return () => {
      active = false
      ro.disconnect()
      window.removeEventListener('resize', onUpdate)
    }
  }, [measure, reduce])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.65', 'end end'],
  })

  // Complete full right-to-left sweep by 0.92 before unpinning into Selected work
  const x = useTransform(scrollYProgress, [0, 0.92], [bounds.startX, bounds.endX])

  if (reduce) {
    return (
      <section
        aria-label="Shaurya Gupta"
        className="flex items-center justify-center py-14 [overflow-x:clip] sm:py-20"
      >
        <h2 className="bg-gradient-to-r from-ink via-azure to-navy bg-clip-text text-center font-sans text-[clamp(2rem,7vw,5.5rem)] font-black uppercase leading-none tracking-[-0.04em] text-transparent">
          SHAURYA GUPTA
        </h2>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Shaurya Gupta"
      className="relative h-[155dvh] w-full [overflow-x:clip] md:h-[180dvh]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100dvh] w-full items-center overflow-hidden"
      >
        <motion.h2
          ref={textRef}
          style={{ x }}
          className="inline-block w-max shrink-0 whitespace-nowrap bg-gradient-to-r from-ink via-azure to-navy bg-clip-text font-sans text-[clamp(3.75rem,18dvh,10rem)] font-black uppercase leading-none tracking-[-0.05em] text-transparent will-change-transform md:text-[clamp(5.5rem,28dvh,16rem)]"
        >
          SHAURYA GUPTA
        </motion.h2>
      </div>
    </section>
  )
}
