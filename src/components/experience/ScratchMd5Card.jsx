import { useCallback, useEffect, useRef, useState } from 'react'
import { Eye, LockKey } from '@phosphor-icons/react'
import { md5 } from './md5'

export function ScratchMd5Card({ explanation }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const drawingRef = useRef(false)
  const lastPointRef = useRef(null)
  const strokeCountRef = useRef(0)

  const [revealed, setRevealed] = useState(false)
  const [scratchPct, setScratchPct] = useState(0)
  const [demoInput, setDemoInput] = useState('inovamax-platform')

  const drawDitherCover = useCallback(() => {
    const canvas = canvasRef.current
    const wrap = containerRef.current
    if (!canvas || !wrap) return

    const rect = wrap.getBoundingClientRect()
    const w = Math.max(260, Math.floor(rect.width))
    const h = Math.max(220, Math.floor(rect.height))
    canvas.width = w
    canvas.height = h

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    // Base grey dithered surface
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#c4ccd9'
    ctx.fillRect(0, 0, w, h)

    // Subtle halftone dither dot matrix
    ctx.fillStyle = '#9aa5b8'
    for (let y = 4; y < h; y += 8) {
      for (let x = (y % 16 === 0 ? 4 : 8); x < w; x += 8) {
        ctx.fillRect(x, y, 2.5, 2.5)
      }
    }

    // Center prompt text
    ctx.fillStyle = '#0a0a0a'
    ctx.font = '700 22px "Geist Variable", ui-sans-serif, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Scratch me', w / 2, h / 2 - 10)

    ctx.fillStyle = 'rgba(10,10,10,0.68)'
    ctx.font = '500 12px "Geist Variable", ui-sans-serif, system-ui, sans-serif'
    ctx.fillText('Drag across this surface or use Reveal', w / 2, h / 2 + 16)
  }, [])

  useEffect(() => {
    if (revealed) return
    drawDitherCover()
    const ro = new ResizeObserver(() => {
      if (!revealed) drawDitherCover()
    })
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [drawDitherCover, revealed])

  const measureScratchedRatio = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const { width, height } = canvas
    const data = ctx.getImageData(0, 0, width, height).data
    let cleared = 0
    let sampled = 0
    // Sample every 16th pixel for fast calculation
    for (let i = 3; i < data.length; i += 64) {
      sampled++
      if (data[i] < 128) cleared++
    }
    const ratio = sampled > 0 ? cleared / sampled : 0
    setScratchPct(Math.min(100, Math.round(ratio * 100)))
    if (ratio >= 0.6) {
      setRevealed(true)
    }
  }

  const getLocalCoords = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0]?.clientY : e.clientY
    if (clientX == null || clientY == null) return null
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  const scratchAt = (pt) => {
    const canvas = canvasRef.current
    if (!canvas || !pt) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 42

    if (lastPointRef.current) {
      ctx.beginPath()
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
      ctx.lineTo(pt.x, pt.y)
      ctx.stroke()
    } else {
      ctx.beginPath()
      ctx.arc(pt.x, pt.y, 21, 0, Math.PI * 2)
      ctx.fill()
    }

    lastPointRef.current = pt
    strokeCountRef.current += 1
    if (strokeCountRef.current % 4 === 0) {
      measureScratchedRatio()
    }
  }

  const startScratch = (e) => {
    if (revealed) return
    drawingRef.current = true
    lastPointRef.current = null
    scratchAt(getLocalCoords(e))
  }

  const moveScratch = (e) => {
    if (!drawingRef.current || revealed) return
    scratchAt(getLocalCoords(e))
  }

  const endScratch = () => {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastPointRef.current = null
    measureScratchedRatio()
  }

  const hashOutput = md5(demoInput)

  return (
    <div className="rounded-2xl border border-ink/15 bg-paper p-5 text-ink shadow-[0_14px_34px_rgba(10,10,10,.12)] sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <LockKey size={18} weight="bold" className="text-azure" />
          <span className="text-sm font-bold tracking-tight">MD5 Hashing Explanation &amp; Live Demo</span>
        </div>

        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-semibold text-paper transition-transform hover:-translate-y-0.5 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure"
          >
            <Eye size={14} weight="bold" />
            <span>Reveal ({scratchPct}%)</span>
          </button>
        )}
      </div>

      {/* Underlying accessible card (never hidden from screen readers) */}
      <div
        ref={containerRef}
        className="relative min-h-[240px] overflow-hidden rounded-xl border border-ink/12 bg-[#eef1f8] p-5"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-ink/85 sm:text-base">{explanation}</p>

          <div className="rounded-xl border border-ink/12 bg-paper p-4">
            <label htmlFor="md5-demo-input" className="block text-xs font-semibold text-ink/75">
              Live client-side MD5 demo (type anything)
            </label>
            <input
              id="md5-demo-input"
              type="text"
              value={demoInput}
              onChange={(e) => setDemoInput(e.target.value)}
              disabled={!revealed}
              placeholder="Enter text to hash..."
              className="mt-2 w-full rounded-lg border border-ink/20 bg-paper px-3 py-2 font-mono text-sm text-ink focus:border-azure focus:outline-none disabled:opacity-60"
            />
            <div className="mt-3 flex flex-col gap-1">
              <span className="font-mono text-[11px] font-semibold text-ink/60">MD5 Digest (128-bit hex)</span>
              <output
                htmlFor="md5-demo-input"
                aria-live="polite"
                className="break-all rounded-lg bg-ink px-3 py-2 font-mono text-xs font-semibold tracking-wide text-butter sm:text-sm"
              >
                {hashOutput}
              </output>
            </div>
          </div>
        </div>

        {/* Scratch-off dithered canvas overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            onMouseDown={startScratch}
            onMouseMove={moveScratch}
            onMouseUp={endScratch}
            onMouseLeave={endScratch}
            onTouchStart={startScratch}
            onTouchMove={moveScratch}
            onTouchEnd={endScratch}
            aria-label="Scratch canvas hiding MD5 explanation. Use your pointer or press the Reveal button above."
            className="absolute inset-0 size-full cursor-crosshair touch-none"
          />
        )}
      </div>
    </div>
  )
}
