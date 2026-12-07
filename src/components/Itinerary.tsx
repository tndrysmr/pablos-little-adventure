import { useState, type ComponentType } from 'react'
import {
  Camera,
  Clapperboard,
  Coffee,
  Footprints,
  Heart,
  Hotel,
  MapPin,
  Moon,
  Navigation,
  Plane,
  ShoppingBag,
  Sunset,
  UtensilsCrossed,
  type LucideProps,
} from 'lucide-react'
import { itinerary, type Activity, type IconName } from '../data/itinerary'
import { todayInPekanbaru } from '../lib/helpers'
import PabloSays from './PabloSays'
import SectionHeading from './SectionHeading'

const ICONS: Record<IconName, ComponentType<LucideProps>> = {
  plane: Plane,
  hotel: Hotel,
  food: UtensilsCrossed,
  coffee: Coffee,
  camera: Camera,
  walk: Footprints,
  sunset: Sunset,
  shopping: ShoppingBag,
  movie: Clapperboard,
  heart: Heart,
  sleep: Moon,
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00+07:00`).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Jakarta',
  })
}

export default function Itinerary() {
  const [activeId, setActiveId] = useState(() => {
    const today = todayInPekanbaru()
    return itinerary.find((d) => d.date === today)?.id ?? itinerary[0]?.id
  })
  const day = itinerary.find((d) => d.id === activeId) ?? itinerary[0]

  if (!day) return null

  return (
    <section id="itinerary" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="The plan"
          title="Our Little Itinerary"
          subtitle="Three days, a loose plan, and plenty of snacks."
        />

        <PabloSays className="mx-auto mb-8 w-fit" expression="idle">
          Here's the plan. Changes are subject to management approval.
        </PabloSays>

        {/* Day tabs */}
        <div role="tablist" aria-label="Trip days" className="grid grid-cols-3 gap-2 rounded-3xl border border-line bg-white p-1.5 shadow-[var(--shadow-soft)]">
          {itinerary.map((d) => {
            const selected = d.id === day.id
            return (
              <button
                key={d.id}
                id={`tab-${d.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${d.id}`}
                onClick={() => setActiveId(d.id)}
                className={`flex min-h-16 flex-col items-center justify-center rounded-[1.1rem] px-1 py-2 transition-colors ${
                  selected ? 'bg-choco text-cream' : 'text-cocoa hover:bg-cream'
                }`}
              >
                <span className="font-pixel text-base leading-none font-semibold sm:text-lg">{d.label}</span>
                <span className={`mt-1 text-[11px] font-bold sm:text-xs ${selected ? 'text-blush' : 'text-cocoa/80'}`}>
                  {formatDate(d.date)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div
          key={day.id}
          id={`panel-${day.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${day.id}`}
          className="mt-8 animate-fade-up"
        >
          <div className="mb-6 text-center">
            <p className="font-hand text-2xl text-dusty-deep">the theme</p>
            <h3 className="text-2xl font-extrabold sm:text-3xl">“{day.theme}”</h3>
          </div>

          <ol className="relative ml-4 border-l-2 border-dashed border-dusty/70 pl-7 sm:ml-6 sm:pl-9">
            {day.activities.map((a, i) => (
              <ActivityCard key={`${day.id}-${i}`} activity={a} index={i} />
            ))}
          </ol>

          <p className="mt-6 text-center text-sm text-cocoa">
            Items stamped <span className="rounded border border-dusty-deep/60 px-1 text-[10px] font-extrabold tracking-widest text-dusty-deep">TBC</span> are
            still drafts. They get finalized after Pablo reviews your answers.
          </p>
        </div>
      </div>
    </section>
  )
}

function ActivityCard({ activity: a, index }: { activity: Activity; index: number }) {
  const Icon = ICONS[a.icon ?? 'heart']
  const tilt = index % 2 === 0 ? 'sm:-rotate-[0.4deg]' : 'sm:rotate-[0.4deg]'

  return (
    <li className="relative mb-6 last:mb-0">
      {/* timeline dot */}
      <span
        aria-hidden="true"
        className="absolute top-4 -left-[calc(1.75rem+13px)] grid h-6 w-6 place-items-center rounded-full border-2 border-dusty-deep bg-cream sm:-left-[calc(2.25rem+13px)]"
      >
        <span className="h-2 w-2 rounded-full bg-dusty-deep" />
      </span>

      <article className={`card relative p-4 transition-transform duration-300 hover:rotate-0 sm:p-5 ${tilt}`}>
        {a.tentative && (
          <span className="absolute top-3 right-3 rotate-6 rounded-md border-2 border-dusty-deep/60 px-1.5 py-0.5 text-[10px] font-extrabold tracking-widest text-dusty-deep">
            TBC
          </span>
        )}

        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blush text-choco">
            <Icon size={19} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 pr-8">
            <p className="text-xs font-extrabold tracking-wide text-dusty-deep uppercase">{a.time}</p>
            <h4 className="text-lg leading-snug font-extrabold">{a.title}</h4>
            <p className="mt-0.5 flex items-start gap-1 text-sm font-semibold text-cocoa">
              <MapPin size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
              <span className="break-words">{a.location}</span>
            </p>
          </div>
        </div>

        <p className="mt-3 text-[0.95rem] text-choco/90">{a.description}</p>

        {a.notes && <p className="mt-2 font-hand text-xl leading-tight text-cocoa">note: {a.notes}</p>}

        {a.locationUrl && (
          <a
            href={a.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-cream px-3.5 text-sm font-bold text-choco hover:border-dusty"
          >
            <Navigation size={14} aria-hidden="true" />
            View Location
          </a>
        )}
      </article>
    </li>
  )
}
