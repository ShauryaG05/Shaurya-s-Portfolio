import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Copy,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from '@phosphor-icons/react'
import { Hologram3D } from './Hologram3D'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const ease = [0.2, 0, 0, 1]

const hologramReplies = [
  'Hey — drag to spin or click to pulse.',
  'Always down to build something great.',
  'Send a message using the form.',
]

const inputClass =
  'w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-paper placeholder:text-paper/45 transition-colors focus:border-white/60 focus:bg-white/15 focus:outline-none'

export function ContactSection({ content: c }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)
  const [replyIdx, setReplyIdx] = useState(0)
  const [customReply, setCustomReply] = useState(null)

  const handlePointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const handleHologramTap = useCallback(() => {
    setCustomReply(null)
    setReplyIdx((i) => (i + 1) % hologramReplies.length)
  }, [])

  const updateField = (key) => (e) => {
    if (error) setError('')
    if (sent) setSent(false)
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setError('Please fill in your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    const subject = `Portfolio Contact from ${name}`
    const body = `From: ${name} (${email})\n\n${message}`
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSent(true)
    setCustomReply(`Thanks ${name} — opening your mail app!`)
    setPulseKey((k) => k + 1)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(c.email)
      setCopied(true)
      setCustomReply('Email copied!')
      setPulseKey((k) => k + 1)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${c.email}`
    }
  }

  const activeMessage = customReply ?? hologramReplies[replyIdx]

  return (
    <footer
      id="contact"
      onPointerMove={handlePointerMove}
      className="group/footer relative overflow-hidden rounded-[28px] bg-azure p-6 text-paper sm:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg,rgba(255,255,255,.09) 0 1px,transparent 1px 8.333%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/footer:opacity-100"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.14), transparent 70%)',
        }}
      />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-10">
        {/* Left: Contact Form & Links */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-tight opacity-75">Contact</h2>

            <p className="mt-3 max-w-xl text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
              Let’s build something worth shipping.
            </p>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 rounded-2xl border border-white/20 bg-navy/25 p-4 backdrop-blur-sm sm:p-5"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium opacity-80">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={updateField('name')}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium opacity-80">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={updateField('email')}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-3">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium opacity-80">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={form.message}
                  onChange={updateField('message')}
                  placeholder="Tell me about what you’re building..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {error && (
                <p role="alert" className="mt-2.5 text-xs font-medium text-butter">
                  {error}
                </p>
              )}

              {sent && (
                <p role="status" className="mt-2.5 text-xs font-medium text-emerald-200">
                  Your mail client should open with this message ready. No mail app configured? Use Copy Email below.
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-paper px-5 text-sm font-semibold text-ink shadow-[0_2px_10px_rgba(10,10,10,.16)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.96]"
                >
                  <PaperPlaneTilt size={16} weight="bold" />
                  <span>Send Message</span>
                </button>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 text-xs font-medium text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 active:scale-[0.96] sm:text-sm"
                >
                  {copied ? <Check size={15} weight="bold" className="text-emerald-300" /> : <Copy size={15} weight="bold" />}
                  <span>{copied ? 'Copied' : c.email}</span>
                </button>
              </div>
            </form>

            {/* Social Links */}
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {c.links.map((l) => {
                const isGitHub = l.label === 'GitHub'
                return (
                  <li key={l.label}>
                    <a
                      href={l.url}
                      {...ext}
                      className={`group/link flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                        isGitHub
                          ? 'border-[#363d45] bg-[#24292f] text-paper shadow-[0_4px_14px_rgba(10,10,10,.2)] hover:bg-[#2f363d]'
                          : 'border-white/18 bg-white/8 hover:bg-white/16'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {isGitHub ? <GithubLogo size={18} weight="bold" /> : <LinkedinLogo size={18} weight="bold" />}
                        <span>{l.label}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        weight="bold"
                        className="opacity-70 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <p className="mt-6 text-sm opacity-75">
            © {new Date().getFullYear()} {c.name}
          </p>
        </div>

        {/* Right: Interactive 3D Hologram */}
        <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#061322] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_20px_50px_rgba(6,16,32,.38)] sm:min-h-[430px]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(56,189,248,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.09) 1px,transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sky-500/20 via-sky-400/5 to-transparent"
          />

          <div className="relative z-10 flex-1">
            <Hologram3D pulseKey={pulseKey} onInteract={handleHologramTap} />

            <div className="pointer-events-none absolute inset-x-0 top-1 flex justify-center px-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMessage}
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.25, ease }}
                  className="max-w-[92%] rounded-full border border-sky-300/25 bg-[#091d34]/85 px-3.5 py-1.5 text-center text-xs font-medium text-sky-100 shadow-[0_6px_20px_rgba(0,0,0,.35)] backdrop-blur-md"
                >
                  {activeMessage}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
