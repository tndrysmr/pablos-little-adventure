import type { ReactNode } from 'react'
import { ArrowRight, MapPin, Navigation } from 'lucide-react'
import { itinerary, type Activity } from '../data/itinerary'
import { activityStart, formatIn, todayInPekanbaru } from '../lib/helpers'

type Timed = { activity: Activity; start: number }

function timedActivities(dayIndex: number): Timed[] {
  const day = itinerary[dayIndex]
  if (!day) return []
  return day.activities
    .map((activity) => ({ activity, start: activityStart(day.date, activity.time) }))
    .filter((x): x is Timed => x.start !== null)
}

/** Live "what's now / what's next" card, shown in the hero during the trip. */
export default function TodayCard({ now }: { now: number }) {
  const dayIndex = itinerary.findIndex((d) => d.date === todayInPekanbaru(now))
  const day = itinerary[dayIndex]

  if (!day) {
    return (
      <Shell label="Status: it's happening">
        <p className="mt-1 text-xl font-extrabold">You're in Pekanbaru.</p>
        <p className="text-sm text-cocoa">Pablo is on duty. Please behave accordingly.</p>
      </Shell>
    )
  }

  const items = timedActivities(dayIndex)
  const current = [...items].reverse().find((x) => x.start <= now)
  const next = items.find((x) => x.start > now)
  const tomorrow = timedActivities(dayIndex + 1)[0]
  const isLastDay = dayIndex === itinerary.length - 1

  return (
    <Shell label={`${day.label} of ${itinerary.length} · ${day.theme}`}>
      {day.pabloNote && next && <p className="mt-1 font-hand text-xl leading-tight text-cocoa">Pablo: {day.pabloNote}</p>}

      {current && next && (
        <p className="mt-3 text-sm text-cocoa">
          <span className="font-extrabold text-choco">Now-ish:</span> {current.activity.title}
        </p>
      )}

      {next ? (
        <NextUp item={next} label="Next up" when={`in ${formatIn(next.start - now)}`} />
      ) : !isLastDay && tomorrow ? (
        <>
          <p className="mt-3 text-sm font-bold text-choco">That's it for today. Go to sleep. I already am.</p>
          <NextUp item={tomorrow} label="Tomorrow" when={tomorrow.activity.time} />
        </>
      ) : (
        <p className="mt-3 text-sm font-bold text-choco">That was the last one. Safe flight. I'm not crying, you're crying.</p>
      )}

      <a href="#itinerary" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-dusty-deep hover:underline">
        See the full plan
        <ArrowRight size={14} aria-hidden="true" />
      </a>
    </Shell>
  )
}

function Shell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mx-auto mt-7 max-w-md rounded-2xl border border-line bg-white/90 p-4 text-left shadow-[var(--shadow-soft)] lg:mx-0">
      <p className="pixel-label text-[11px] text-dusty-deep">{label}</p>
      {children}
    </div>
  )
}

function NextUp({ item, label, when }: { item: Timed; label: string; when: string }) {
  const a = item.activity
  return (
    <div className="mt-2 rounded-xl bg-cream px-3.5 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[11px] font-extrabold tracking-wide text-cocoa uppercase">{label}</span>
        <span className="text-sm font-extrabold whitespace-nowrap text-dusty-deep">{when}</span>
      </div>
      <p className="mt-0.5 text-lg leading-snug font-extrabold">{a.title}</p>
      <p className="mt-0.5 flex items-start gap-1 text-sm text-cocoa">
        <MapPin size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
        {a.location}
      </p>
      {a.locationUrl && (
        <a
          href={a.locationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-xs font-bold text-choco hover:border-dusty"
        >
          <Navigation size={13} aria-hidden="true" />
          View Location
        </a>
      )}
    </div>
  )
}
