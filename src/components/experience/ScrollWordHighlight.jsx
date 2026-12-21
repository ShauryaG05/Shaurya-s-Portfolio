import { motion, useTransform, useReducedMotion } from 'motion/react'

function RevealWord({ word, index, total, progress, isAccent }) {
  const denom = Math.max(1, total - 1)
  // Complete 100% of words smoothly by progress = 0.88 so the full sentence sits crisp
  // for the final ~12% of the longer pin runway before unpinning into the portal.
  const start = (index / denom) * 0.72
  const end = Math.min(0.88, start + 0.16)
  const opacity = useTransform(progress, [start, end], [0.16, 1])

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block will-change-[opacity] ${
        isAccent ? 'text-azure' : 'text-ink'
      }`}
    >
      {word}
    </motion.span>
  )
}

export function ScrollWordHighlight({ text, progress, accentFromIndex }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const accentStart = typeof accentFromIndex === 'number' ? accentFromIndex : Math.max(0, words.length - 3)

  if (reduce || !progress) {
    return (
      <p className="max-w-3xl text-[clamp(1.75rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ink">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className={idx >= accentStart ? 'text-azure' : 'text-ink'}>
            {word}{idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>
    )
  }

  return (
    <div className="py-2">
      <p className="max-w-3xl text-[clamp(1.75rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.035em]">
        {words.map((word, idx) => (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            index={idx}
            total={words.length}
            progress={progress}
            isAccent={idx >= accentStart}
          />
        ))}
      </p>
    </div>
  )
}
