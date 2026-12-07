import { ArrowDown, CalendarHeart } from 'lucide-react'
import { config } from '../data/config'
import { getTripPhase, useNow } from '../lib/helpers'
import type { PabloExpression } from './Pablo'
import PokeablePablo from './PokeablePablo'
import TodayCard from './TodayCard'
import { usePoke } from '../lib/usePoke'
import { FloatingBits, PixelHeart } from './Decorations'

export default function Welcome() {
  const now = useNow(1000)
  const { reaction, poke, tapKey } = usePoke()
  const phase = getTripPhase(now)

  const pabloLine =
    phase.kind === 'before'
      ? "Oh, you're actually coming. Took you long enough."
      : phase.kind === 'during'
        ? "You're here. I'll pretend I wasn't waiting."
        : 'That happened. I am still recovering.'

  const expression: PabloExpression = phase.kind === 'during' ? 'excited' : phase.kind === 'after' ? 'heart' : 'idle'

  return (
    <section id="home" className="relative overflow-hidden px-4 pt-24 pb-16 sm:px-6 sm:pt-28 lg:pt-32 lg:pb-24">
      <FloatingBits />

      <div className="relative mx-auto grid max-w-6xl items-center gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Title block */}
        <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <p className="pixel-label inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] text-cocoa">
            <span className="h-1.5 w-1.5 rounded-full bg-dusty-deep" />
            Trip file · Pekanbaru, Riau
          </p>

          <h1 className="mt-5 font-pixel text-[2.6rem] leading-[1.02] font-semibold text-choco min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
            Pablo's Little
            <br />
            <span className="text-dusty-deep">Adventure</span>
          </h1>

          <p className="mt-3 font-hand text-3xl text-cocoa sm:text-4xl">{config.trip.subtitle}</p>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 text-sm font-extrabold text-choco">
            <CalendarHeart size={16} aria-hidden="true" />
            {config.trip.dateLabel}
          </p>
        </div>

        {/* Pablo polaroid */}
        <div className="relative mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[340px]">
          <div className="polaroid relative rotate-[2.5deg]">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
            <div className="grid aspect-square place-items-center overflow-hidden rounded-[4px] bg-blush/70">
              <div className="w-[72%] pt-3">
                <PokeablePablo
                  expression={reaction?.expression ?? expression}
                  size={220}
                  onPoke={poke}
                  tapKey={tapKey}
                  className="w-full"
                  pabloClassName="!w-full [&_svg]:h-auto [&_svg]:w-full"
                />
              </div>
            </div>
            <p className="absolute inset-x-0 bottom-2.5 text-center font-hand text-xl text-cocoa sm:text-2xl">
              Pablo, travel supervisor (unpaid)
            </p>
          </div>

          {/* Speech bubble */}
          <div className="relative mx-auto -mt-2 w-[96%] -rotate-1 rounded-2xl border border-line bg-white px-4 py-3 shadow-[var(--shadow-soft)] sm:absolute sm:-bottom-20 sm:-left-14 sm:mt-0 sm:w-60">
            <span
              aria-hidden="true"
              className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 rotate-45 border-t border-l border-line bg-white sm:left-[70%]"
            />
            <p className="pixel-label text-[10px] text-dusty-deep">Pablo</p>
            <p aria-live="polite" className="text-[0.95rem] leading-snug font-semibold">
              {reaction ? reaction.text : pabloLine}
            </p>
            {tapKey === 0 && <p className="mt-1 font-hand text-lg leading-tight text-cocoa/80">psst, tap him. He hates it.</p>}
          </div>
        </div>

        {/* Intro + countdown + button */}
        <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
          <p className="mx-auto max-w-md text-lg text-cocoa lg:mx-0">
            Finally, we're going to make memories together.
            <span className="block text-base text-cocoa/80">Pablo has been put in charge. Nobody asked him.</span>
          </p>

          {phase.kind === 'during' ? <TodayCard now={now} /> : <Countdown phase={phase} />}

          <div className="mt-8 flex justify-center lg:justify-start">
            <a href="#wallet" className="btn btn-primary px-7 text-base">
              Start Our Adventure
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Countdown({ phase }: { phase: ReturnType<typeof getTripPhase> }) {
  if (phase.kind === 'during') {
    return (
      <div className="mx-auto mt-7 max-w-md rounded-2xl border border-line bg-white/80 p-4 text-center lg:mx-0 lg:text-left">
        <p className="pixel-label text-xs text-dusty-deep">Status: it's happening</p>
        <p className="mt-1 text-2xl font-extrabold">
          Day {phase.day} of {phase.totalDays}
        </p>
        <p className="text-sm text-cocoa">Pablo is on duty. Please behave accordingly.</p>
      </div>
    )
  }

  if (phase.kind === 'after') {
    return (
      <div className="mx-auto mt-7 max-w-md rounded-2xl border border-line bg-white/80 p-4 text-center lg:mx-0 lg:text-left">
        <p className="pixel-label inline-flex items-center gap-1.5 text-xs text-dusty-deep">
          <PixelHeart size={10} /> Mission complete
        </p>
        <p className="mt-1 text-xl font-extrabold">Three days. Zero regrets.</p>
        <p className="text-sm text-cocoa">The site stays up. Pablo insists on keeping the records.</p>
      </div>
    )
  }

  const total = Math.floor(phase.ms / 1000)
  const units = [
    { label: 'days', value: Math.floor(total / 86400) },
    { label: 'hours', value: Math.floor((total % 86400) / 3600) },
    { label: 'mins', value: Math.floor((total % 3600) / 60) },
    { label: 'secs', value: total % 60 },
  ]

  return (
    <div className="mt-7">
      <p className="pixel-label text-xs text-cocoa">Countdown to December 11</p>
      <div
        className="mx-auto mt-2 grid max-w-sm grid-cols-4 gap-2 lg:mx-0"
        role="timer"
        aria-label={`${units[0].value} days, ${units[1].value} hours and ${units[2].value} minutes to go`}
      >
        {units.map((u) => (
          <div key={u.label} className="rounded-xl border border-line bg-white py-2.5 text-center shadow-[var(--shadow-soft)]">
            <span className="block text-2xl font-extrabold tabular-nums sm:text-3xl" aria-hidden="true">
              {String(u.value).padStart(2, '0')}
            </span>
            <span className="text-[11px] font-bold tracking-wide text-cocoa uppercase" aria-hidden="true">
              {u.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 font-hand text-xl text-cocoa">Pablo is counting. Reluctantly.</p>
    </div>
  )
}
