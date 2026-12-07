import Pablo, { type PabloExpression } from './Pablo'

type Props = {
  expression: PabloExpression
  size: number
  onPoke: () => void
  tapKey: number
  className?: string
  pabloClassName?: string
}

/** Pablo as a button. Tapping him triggers a reaction (handled by the parent via usePoke). */
export default function PokeablePablo({ expression, size, onPoke, tapKey, className = '', pabloClassName = '' }: Props) {
  return (
    <button
      type="button"
      onClick={onPoke}
      aria-label="Poke Pablo"
      className={`shrink-0 cursor-pointer rounded-2xl transition-transform active:scale-95 ${className}`}
    >
      <span key={tapKey} className={`block ${tapKey > 0 ? 'animate-wiggle' : ''}`}>
        <Pablo expression={expression} size={size} className={pabloClassName} />
      </span>
    </button>
  )
}
