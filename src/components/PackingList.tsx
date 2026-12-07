import { useEffect, useState } from 'react'
import { Check, Luggage } from 'lucide-react'
import { packingAllDone, packingList } from '../data/packing'
import { readStorage, writeStorage } from '../lib/helpers'
import PokeablePablo from './PokeablePablo'
import { usePoke } from '../lib/usePoke'

const STORAGE_KEY = 'pablo-packing-v1'

export default function PackingList() {
  const [packed, setPacked] = useState<string[]>(() => {
    const saved = readStorage<string[]>(STORAGE_KEY, [])
    return Array.isArray(saved) ? saved.filter((id) => packingList.some((p) => p.id === id)) : []
  })
  const [lastComment, setLastComment] = useState<string | null>(null)
  const { reaction, poke, tapKey } = usePoke()

  useEffect(() => writeStorage(STORAGE_KEY, packed), [packed])

  const total = packingList.length
  const count = packed.length
  const allDone = count === total

  const toggle = (id: string) => {
    const wasPacked = packed.includes(id)
    setPacked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
    const item = packingList.find((p) => p.id === id)
    if (!wasPacked && item) {
      setLastComment(count + 1 === total ? packingAllDone : item.comment)
    } else {
      setLastComment('Unpacking already? Bold.')
    }
  }

  const pabloText =
    reaction?.text ??
    lastComment ??
    (allDone ? packingAllDone : count === 0 ? "Packing list. I made it. You're welcome." : `${count} down, ${total - count} to go.`)

  const expression = reaction?.expression ?? (allDone ? 'happy' : count === 0 ? 'idle' : 'excited')

  return (
    <div className="card relative mt-8 overflow-hidden">
      <span className="tape -top-2 right-10 rotate-6" aria-hidden="true" />
      <div className="p-5 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blush text-choco">
            <Luggage size={21} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-extrabold sm:text-2xl">Pablo's Packing List</h3>
            <p className="text-sm text-cocoa">Tick things off as they go in the bag.</p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3">
          <PokeablePablo expression={expression} size={60} onPoke={poke} tapKey={tapKey} />
          <div className="mt-1 flex-1 rounded-2xl rounded-tl-sm bg-cream px-4 py-3">
            <p className="pixel-label text-[10px] text-dusty-deep">Pablo</p>
            <p aria-live="polite" className="text-[0.95rem] leading-snug font-semibold">
              {pabloText}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div
            className="h-3 flex-1 overflow-hidden rounded-full border border-line bg-white"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={count}
            aria-label="Packing progress"
          >
            <div className="h-full rounded-full bg-dusty-deep transition-[width] duration-500" style={{ width: `${(count / total) * 100}%` }} />
          </div>
          <span className="text-sm font-extrabold tabular-nums">
            {count}/{total}
          </span>
        </div>

        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {packingList.map((item) => {
            const checked = packed.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggle(item.id)}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left text-[0.95rem] font-bold transition-colors ${
                    checked ? 'border-dusty-deep/50 bg-blush/50 text-cocoa' : 'border-line bg-white text-choco hover:border-dusty'
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 ${
                      checked ? 'border-dusty-deep bg-dusty-deep text-white' : 'border-dusty bg-white'
                    }`}
                  >
                    {checked && <Check size={15} strokeWidth={3.5} className="animate-pop" aria-hidden="true" />}
                  </span>
                  <span className={checked ? 'line-through decoration-dusty-deep/60 decoration-2' : ''}>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-4 text-center text-xs text-cocoa/80">Saved on this device only.</p>
      </div>
    </div>
  )
}
