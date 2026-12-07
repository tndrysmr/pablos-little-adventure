import { useEffect, useRef, useState } from 'react'
import { config } from '../data/config'
import { Lock } from 'lucide-react'
import { getTripPhase, useNow } from '../lib/helpers'
import Pablo from './Pablo'
import { PixelHeart } from './Decorations'
import SectionHeading from './SectionHeading'

type State = 'closed' | 'opening' | 'open'

export default function Message() {
  const [state, setState] = useState<State>('closed')
  const [nudged, setNudged] = useState(0)
  const now = useNow(1000)
  const unlockTime = config.message.unlockAt ? new Date(config.message.unlockAt).getTime() : 0
  const locked = Number.isFinite(unlockTime) && now < unlockTime
  const letterRef = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const open = () => {
    if (state !== 'closed') return
    if (locked) {
      setNudged((n) => n + 1)
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setState('opening')
    timer.current = window.setTimeout(() => setState('open'), reduced ? 0 : 1000)
  }

  useEffect(() => {
    if (state === 'open') letterRef.current?.focus({ preventScroll: true })
  }, [state])

  const phase = getTripPhase()
  const unlockLabel = unlockTime ? formatUnlock(unlockTime) : ''
  const pabloLine =
    state === 'closed' && locked
      ? nudged > 0
        ? `Not yet. ${unlockLabel}. I don't make the rules. (I do.)`
        : `There's a letter. It's sealed until ${unlockLabel}. Yes, I checked.`
      : state === 'closed'
        ? "There's a letter for you. It's open now. I didn't read it."
        : phase.kind === 'after'
        ? "Well, that was nice. Unfortunately, the calendar says it's time to go."
        : 'Okay, I read it. Something in my eye. Allergies.'

  const greeting =
    config.message.greeting.trim() || (config.people.her.trim() ? `Hey ${config.people.her.trim()},` : 'Hey you,')
  const isOpen = state !== 'closed'

  return (
    <section id="message" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="One more thing" title="A Little Message For You" />

        {/* Envelope */}
        <div className={`flex flex-col items-center transition-[padding] duration-500 ${isOpen ? 'pt-28 sm:pt-32' : 'pt-0'}`}>
          <button
            key={nudged}
            type="button"
            onClick={open}
            disabled={isOpen}
            aria-label={isOpen ? 'Letter opened' : locked ? `Letter locked until ${unlockLabel}` : 'Open the letter'}
            className={`envelope group relative aspect-[3/2] w-[min(320px,86vw)] ${isOpen ? 'is-open cursor-default' : 'cursor-pointer'} ${nudged > 0 ? 'animate-wiggle' : ''}`}
            style={{ perspective: '900px' }}
          >
            {/* back */}
            <span className="absolute inset-0 rounded-2xl bg-[#E2B3B9] shadow-[var(--shadow-lift)]" />
            {/* letter peeking out */}
            <span className="envelope-letter lined absolute inset-x-5 top-4 bottom-4 z-[1] rounded-lg bg-white px-4 pt-3 text-left shadow-sm">
              <span className="font-hand text-xl text-cocoa">{greeting}</span>
            </span>
            {/* front pocket */}
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-[2] h-full w-full" aria-hidden="true">
              <path d="M0 200 L0 22 Q0 0 22 0 L150 120 L278 0 Q300 0 300 22 L300 200 Z" fill="#F0CCD1" />
              <path d="M0 200 L150 96 L300 200 Z" fill="#EBC0C6" />
            </svg>
            {/* flap */}
            <span
              className="envelope-flap absolute inset-x-0 top-0 h-[58%] rounded-t-2xl bg-dusty"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', zIndex: isOpen ? 0 : 3 }}
            />
            {/* seal */}
            <span
              className={`absolute top-[46%] left-1/2 z-[4] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-md transition-all duration-300 ${
                isOpen ? 'scale-50 opacity-0' : 'group-hover:scale-110'
              }`}
            >
              {locked ? <Lock size={19} className="text-dusty-deep" aria-hidden="true" /> : <PixelHeart size={22} color="#E35D6A" />}
            </span>
          </button>

          {locked ? (
            <div className="mt-5 text-center">
              <p className="pixel-label text-xs text-cocoa">Opens in</p>
              <p className="mt-0.5 text-lg font-extrabold tabular-nums">{formatCountdown(unlockTime - now)}</p>
            </div>
          ) : (
            <p className={`pixel-label mt-5 text-xs text-cocoa transition-opacity ${isOpen ? 'opacity-0' : 'animate-pulse'}`} aria-hidden={isOpen}>
              Tap the envelope
            </p>
          )}

          <div className="mt-2 flex items-end gap-3">
            <Pablo expression={isOpen ? 'heart' : 'idle'} size={state === 'open' ? 96 : 80} />
            <p aria-live="polite" className="mb-4 max-w-[240px] rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3 text-[0.95rem] leading-snug font-semibold shadow-[var(--shadow-soft)]">
              {pabloLine}
            </p>
          </div>
        </div>

        {/* The letter */}
        {state === 'open' && (
          <div
            ref={letterRef}
            tabIndex={-1}
            className="card relative mt-8 animate-fade-up overflow-hidden px-6 pt-8 pb-8 outline-none sm:px-10"
          >
            <span className="tape -top-2 left-8 -rotate-6" aria-hidden="true" />
            <span className="tape -top-2 right-8 rotate-6" aria-hidden="true" />

            <div className="lined text-[1.05rem] leading-8 text-choco">
              <p className="font-hand text-3xl leading-8">{greeting}</p>
              {config.message.paragraphs.map((p, i) => (
                <p key={i} className="mt-8">
                  {p}
                </p>
              ))}
              {config.message.closing.trim() && (
                <p className="mt-8 font-hand text-[1.7rem] leading-8 text-dusty-deep">{config.message.closing}</p>
              )}
              <p className="mt-8 text-right font-hand text-3xl leading-8">— {config.people.me}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function formatUnlock(time: number) {
  const d = new Date(time)
  const day = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Jakarta' })
  const clock = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Jakarta' })
  return `${day}, ${clock}`
}

function formatCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(total / 86400)
  const h = Math.floor((total % 86400) / 3600)
  const m = Math.floor((total % 3600) / 60)
  const sec = total % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d > 0 ? `${d}d ` : ''}${pad(h)}h ${pad(m)}m ${pad(sec)}s`
}
