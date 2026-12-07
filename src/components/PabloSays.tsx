import type { ReactNode } from 'react'
import type { PabloExpression } from './Pablo'
import PokeablePablo from './PokeablePablo'
import { usePoke } from '../lib/usePoke'

type Props = {
  children: ReactNode
  expression?: PabloExpression
  size?: number
  className?: string
}

/** Pablo + a speech bubble. Tap Pablo and he answers back for a moment. */
export default function PabloSays({ children, expression = 'idle', size = 76, className = '' }: Props) {
  const { reaction, poke, tapKey } = usePoke()

  return (
    <div className={`flex items-end gap-3 ${className}`}>
      <PokeablePablo expression={reaction?.expression ?? expression} size={size} onPoke={poke} tapKey={tapKey} />
      <div className="relative mb-4 max-w-xs rounded-2xl border border-line bg-white px-4 py-3 shadow-[var(--shadow-soft)]">
        <p className="pixel-label mb-0.5 text-[10px] text-dusty-deep">Pablo</p>
        <p aria-live="polite" className="text-[0.95rem] leading-snug font-semibold text-choco">
          {reaction ? reaction.text : children}
        </p>
        {/* bubble tail */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 -left-[7px] h-3.5 w-3.5 rotate-45 border-b border-l border-line bg-white"
        />
      </div>
    </div>
  )
}
