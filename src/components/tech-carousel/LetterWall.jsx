import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'motion/react'

function MarqueeRow({ glyph, direction, baseSpeed, scrollVelocity, velocityBoostMax, active, reduced }) {
  const xPct = useMotionValue(direction > 0 ? -50 : 0)
  const posRef = useRef(direction > 0 ? -50 : 0)
  const repeats = Array.from({ length: 18 }, (_, i) => i)

  useAnimationFrame((_, delta) => {
    if (reduced || !active) return
    const dt = Math.min(delta, 50) / 1000
    const vel = Math.abs(scrollVelocity.get())
    const boost = 1 + Math.min(Math.max(0, velocityBoostMax - 1), vel / 850)
    // Speed expressed in % of track width per second
    const step = (baseSpeed * boost * dt) / 14

    let next = posRef.current + direction * step
    if (direction < 0 && next <= -50) next += 50
    if (direction > 0 && next >= 0) next -= 50
    posRef.current = next
    xPct.set(`${next}%`)
  })

  return (
    <div className="w-full overflow-hidden select-none">
      <motion.div
        style={reduced ? undefined : { x: xPct }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {repeats.map((i) => (
              <span
                key={i}
                className="px-1 font-black leading-[0.82] tracking-[-0.06em] text-azure/60 text-[24vw] md:text-[clamp(5.5rem,17vh,11.5rem)]"
              >
                {glyph}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function LetterWall({
  word = 'STACK',
  rowsDesktop = 5,
  rowsMobile = 3,
  isMobile = false,
  baseSpeed = 32,
  velocityBoostMax = 2.8,
  scrollVelocity,
  active = true,
  reduced = false,
}) {
  const glyphs = word.toUpperCase().split('')
  const count = isMobile ? rowsMobile : rowsDesktop
  const rows = Array.from({ length: count }, (_, i) => glyphs[i % glyphs.length])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden py-4"
    >
      {rows.map((glyph, idx) => (
        <MarqueeRow
          key={`${glyph}-${idx}`}
          glyph={glyph}
          direction={idx % 2 === 0 ? -1 : 1}
          baseSpeed={baseSpeed + (idx % 3) * 4}
          scrollVelocity={scrollVelocity}
          velocityBoostMax={velocityBoostMax}
          active={active}
          reduced={reduced}
        />
      ))}
    </div>
  )
}
