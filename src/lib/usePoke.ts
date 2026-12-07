import { useCallback, useEffect, useRef, useState } from 'react'
import { pokeFinale, pokeLines, POKES_FOR_FINALE, type PokeLine } from '../data/pablo'

/** Gap (ms) between taps that still counts as "in a row". */
const STREAK_GAP = 2500

/**
 * Tap reactions for Pablo.
 * Returns the current reaction (or null), a `poke` handler, and a key that
 * changes on every tap (use it to restart the wiggle animation).
 */
export function usePoke() {
  const [reaction, setReaction] = useState<PokeLine | null>(null)
  const [tapKey, setTapKey] = useState(0)
  const streak = useRef(0)
  const lastTap = useRef(0)
  const lastIndex = useRef(-1)
  const hideTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  const poke = useCallback(() => {
    const now = Date.now()
    streak.current = now - lastTap.current < STREAK_GAP ? streak.current + 1 : 1
    lastTap.current = now

    let next: PokeLine
    const finale = streak.current >= POKES_FOR_FINALE
    if (finale) {
      streak.current = 0
      next = pokeFinale
    } else {
      let i = Math.floor(Math.random() * pokeLines.length)
      if (i === lastIndex.current) i = (i + 1) % pokeLines.length
      lastIndex.current = i
      next = pokeLines[i]
    }

    setReaction(next)
    setTapKey((k) => k + 1)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setReaction(null), finale ? 5000 : 2800)
  }, [])

  return { reaction, poke, tapKey }
}
