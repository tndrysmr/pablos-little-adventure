import { useEffect, useState } from 'react'
import { Award, Check, Lock, RotateCcw } from 'lucide-react'
import { badges, pabloQuestLine, quests } from '../data/quests'
import { readStorage, removeStorage, writeStorage } from '../lib/helpers'
import type { PabloExpression } from './Pablo'
import PokeablePablo from './PokeablePablo'
import { usePoke } from '../lib/usePoke'
import { PixelHeart } from './Decorations'
import SectionHeading from './SectionHeading'

const STORAGE_KEY = 'pablo-quest-progress-v1'

export default function Quest() {
  const [done, setDone] = useState<string[]>(() => {
    const saved = readStorage<string[]>(STORAGE_KEY, [])
    return Array.isArray(saved) ? saved.filter((id) => quests.some((q) => q.id === id)) : []
  })
  const [burstId, setBurstId] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const { reaction, poke, tapKey } = usePoke()

  useEffect(() => writeStorage(STORAGE_KEY, done), [done])

  const total = quests.length
  const count = done.length
  const pct = total ? Math.round((count / total) * 100) : 0

  const expression: PabloExpression =
    count === 0 ? 'sleepy' : count >= total ? 'heart' : count >= Math.ceil(total / 2) ? 'excited' : 'happy'

  const toggle = (id: string) => {
    const wasDone = done.includes(id)
    setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))
    if (!wasDone) {
      setBurstId(id)
      window.setTimeout(() => setBurstId((b) => (b === id ? null : b)), 950)
    }
  }

  const reset = () => {
    setDone([])
    removeStorage(STORAGE_KEY)
    setConfirmReset(false)
  }

  return (
    <section id="quest" className="bg-blush/35 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Side quests" title="Pablo's Little Quest" subtitle="Little things we want to do together." />

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          {/* Status panel */}
          <aside className="card relative flex flex-col items-center p-6 text-center lg:sticky lg:top-24 lg:self-start">
            <span className="tape -top-2 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
            <PokeablePablo expression={reaction?.expression ?? expression} size={130} onPoke={poke} tapKey={tapKey} />
            <p className="mt-3 rounded-2xl bg-cream px-4 py-3 text-[0.95rem] leading-snug font-semibold" aria-live="polite">
              {reaction ? reaction.text : pabloQuestLine(count, total)}
            </p>

            {/* Progress */}
            <div className="mt-5 w-full">
              <div className="flex items-baseline justify-between">
                <span className="pixel-label text-xs text-cocoa">Progress</span>
                <span className="text-lg font-extrabold tabular-nums">
                  {count}/{total}
                </span>
              </div>
              <div
                className="mt-2 h-4 w-full overflow-hidden rounded-full border border-line bg-white p-0.5"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={count}
                aria-label="Quest progress"
              >
                <div
                  className="h-full rounded-full bg-dusty-deep transition-[width] duration-500 ease-out"
                  style={{
                    width: `${pct}%`,
                    backgroundImage: 'repeating-linear-gradient(90deg, rgb(255 255 255 / 0.25) 0 6px, transparent 6px 12px)',
                  }}
                />
              </div>
            </div>

            {/* Badges */}
            <div className="mt-6 w-full">
              <p className="pixel-label text-left text-xs text-cocoa">Badges</p>
              <ul className="mt-2 grid grid-cols-3 gap-2">
                {badges.map((b) => {
                  const unlocked = count >= b.needs
                  return (
                    <li
                      key={b.id}
                      className={`rounded-2xl border px-2 py-3 transition-colors ${
                        unlocked ? 'border-dusty-deep/40 bg-blush/50' : 'border-line bg-white'
                      }`}
                    >
                      <span
                        className={`mx-auto grid h-10 w-10 place-items-center rounded-full ${
                          unlocked ? 'animate-pop bg-choco text-[#F2B820]' : 'bg-line text-cocoa/60'
                        }`}
                      >
                        {unlocked ? <Award size={20} aria-hidden="true" /> : <Lock size={16} aria-hidden="true" />}
                      </span>
                      <p className={`mt-1.5 text-xs leading-tight font-extrabold ${unlocked ? 'text-choco' : 'text-cocoa/60'}`}>
                        {b.title}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight text-cocoa/80">
                        {unlocked ? b.caption : `${b.needs} quest${b.needs > 1 ? 's' : ''}`}
                      </p>
                    </li>
                  )
                })}
              </ul>
            </div>

            {count > 0 && (
            <div className="mt-5">
              {confirmReset ? (
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span>Start over?</span>
                    <button type="button" onClick={reset} className="rounded-full bg-choco px-3 py-1.5 text-cream">
                      Yes
                    </button>
                    <button type="button" onClick={() => setConfirmReset(false)} className="rounded-full border border-line px-3 py-1.5">
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-cocoa hover:text-choco"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Reset progress
                  </button>
                )}
            </div>
            )}
          </aside>

          {/* Checklist */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {quests.map((q, i) => {
              const checked = done.includes(q.id)
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggle(q.id)}
                    className={`card relative flex h-full w-full items-start gap-4 p-4 text-left transition-all duration-200 sm:p-5 ${
                      checked ? 'border-dusty-deep/50 bg-[#FFF3F5]' : 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]'
                    }`}
                  >
                    {/* custom checkbox */}
                    <span
                      className={`relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 transition-colors ${
                        checked ? 'border-dusty-deep bg-dusty-deep text-white' : 'border-dusty bg-white'
                      }`}
                    >
                      {checked && <Check size={18} strokeWidth={3.5} className="animate-pop" aria-hidden="true" />}
                      {burstId === q.id && <Burst />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-extrabold tracking-wide text-dusty-deep uppercase">Quest {i + 1}</span>
                      <span className={`block text-lg leading-snug font-extrabold ${checked ? 'text-cocoa line-through decoration-dusty-deep/60 decoration-2' : ''}`}>
                        {q.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-cocoa">{q.description}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <p className="mt-6 text-center text-xs text-cocoa/80">Progress is saved on this device only.</p>
      </div>
    </section>
  )
}

function Burst() {
  const hearts = [
    { dx: '-22px', delay: '0s' },
    { dx: '0px', delay: '0.08s' },
    { dx: '22px', delay: '0.16s' },
  ]
  return (
    <span aria-hidden="true">
      {hearts.map((h, i) => (
        <span key={i} className="burst-heart" style={{ ['--dx' as string]: h.dx, animationDelay: h.delay }}>
          <PixelHeart size={12} color="#E35D6A" />
        </span>
      ))}
    </span>
  )
}
