import { useEffect, useState } from 'react'
import { config } from '../data/config'

/* ---------------- Trip timing ---------------- */

export type TripPhase =
  | { kind: 'before'; ms: number }
  | { kind: 'during'; day: number; totalDays: number }
  | { kind: 'after' }

const DAY_MS = 24 * 60 * 60 * 1000

export function getTripPhase(now: number = Date.now()): TripPhase {
  const start = new Date(config.trip.start).getTime()
  const end = new Date(config.trip.end).getTime()
  if (now < start) return { kind: 'before', ms: start - now }
  if (now <= end) {
    const totalDays = Math.max(1, Math.ceil((end - start) / DAY_MS))
    const day = Math.min(totalDays, Math.floor((now - start) / DAY_MS) + 1)
    return { kind: 'during', day, totalDays }
  }
  return { kind: 'after' }
}

/** Re-renders every `intervalMs` with the current time. */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

/** Today's date in Pekanbaru (WIB, UTC+7) as YYYY-MM-DD. */
export function todayInPekanbaru(now: number = Date.now()) {
  return new Date(now + 7 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

/* ---------------- Itinerary times ---------------- */

/** Rough clock times for word-based slots, used by the live "Today" card. */
const SLOT_TIMES: Record<string, string> = {
  morning: '08:00',
  'late morning': '10:30',
  lunch: '12:30',
  afternoon: '15:00',
  evening: '18:00',
  night: '21:00',
}

/** Start time (ms) of an activity on a given YYYY-MM-DD, in WIB. Null if the time can't be read. */
export function activityStart(date: string, time: string): number | null {
  const m = time.match(/(\d{1,2})[:.](\d{2})/)
  const hhmm = m ? `${m[1].padStart(2, '0')}:${m[2]}` : SLOT_TIMES[time.trim().toLowerCase()]
  if (!hhmm) return null
  const t = new Date(`${date}T${hhmm}:00+07:00`).getTime()
  return Number.isFinite(t) ? t : null
}

/** "2h 15m", "45m", or "any minute now". */
export function formatIn(ms: number) {
  const mins = Math.round(ms / 60000)
  if (mins < 1) return 'any minute now'
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`
}

/* ---------------- Links ---------------- */

export function isUsableUrl(url: string | undefined): url is string {
  if (!url) return false
  try {
    const u = new URL(url)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

/** Turns a Google Drive file link into a direct download link. Returns '' if not a Drive file link. */
export function driveDownloadUrl(url: string) {
  const match = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/)
  return match ? `https://drive.google.com/uc?export=download&id=${match[1]}` : ''
}

/* ---------------- localStorage (safe) ---------------- */

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be unavailable (private mode). The page still works. */
  }
}

export function removeStorage(key: string) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}
