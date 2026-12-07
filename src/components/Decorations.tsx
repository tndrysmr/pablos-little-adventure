type PixelProps = { size?: number; color?: string; className?: string }

function PixelGrid({ rows, size = 20, color = '#DDA6AD', className = '' }: PixelProps & { rows: string[] }) {
  const w = rows[0].length
  const h = rows.length
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={(size * h) / w}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (c === 'X' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null)),
      )}
    </svg>
  )
}

const HEART = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...']
const STAR = ['..X..', '..X..', 'XXXXX', '..X..', '..X..']
const PAW = ['.X.X.', 'X...X', '.XXX.', 'XXXXX', '.XXX.']

export const PixelHeart = (p: PixelProps) => <PixelGrid rows={HEART} {...p} />
export const PixelStar = (p: PixelProps) => <PixelGrid rows={STAR} {...p} />
export const PixelPaw = (p: PixelProps) => <PixelGrid rows={PAW} {...p} />

/** A few soft floating decorations for the hero. Hidden from screen readers. */
export function FloatingBits() {
  const bits = [
    { kind: 'heart', top: '12%', left: '8%', size: 18, delay: '0s', color: '#DDA6AD' },
    { kind: 'star', top: '22%', left: '86%', size: 14, delay: '1.2s', color: '#E7B75F' },
    { kind: 'heart', top: '70%', left: '90%', size: 14, delay: '2.4s', color: '#F0C2C9' },
    { kind: 'star', top: '78%', left: '6%', size: 12, delay: '0.6s', color: '#DDA6AD' },
    { kind: 'heart', top: '40%', left: '94%', size: 10, delay: '3s', color: '#DDA6AD' },
  ] as const
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute animate-drift"
          style={{ top: b.top, left: b.left, animationDelay: b.delay }}
        >
          {b.kind === 'heart' ? <PixelHeart size={b.size} color={b.color} /> : <PixelStar size={b.size} color={b.color} />}
        </span>
      ))}
    </div>
  )
}
