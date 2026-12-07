export type PabloExpression = 'idle' | 'happy' | 'sleepy' | 'excited' | 'heart'

type PabloProps = {
  expression?: PabloExpression
  /** Width in px. Height scales automatically. */
  size?: number
  /** Floating + blinking. Turned off automatically for reduced-motion users. */
  animated?: boolean
  className?: string
}

const HAIR = '#221C1B'
const HAIR_STRAND = '#3D3431'
const FACE = '#FFF7EC'
const MUZZLE = '#1E1918'
const MOUTH = '#F2B820'
const FELT = '#6E6662'
const HEART = '#E35D6A'

const LABELS: Record<PabloExpression, string> = {
  idle: 'Pablo, looking mildly unimpressed',
  happy: 'Pablo, looking pleased',
  sleepy: 'Pablo, half asleep',
  excited: 'Pablo, looking excited',
  heart: 'Pablo, holding a heart',
}

/**
 * Pablo — the mascot, drawn from the real plush:
 * long shaggy black hair, oval cream face, joined grumpy brows,
 * big black muzzle, yellow frown, pink cheeks, felt claws.
 * Pure SVG, no external assets.
 */
export default function Pablo({ expression = 'idle', size = 160, animated = true, className = '' }: PabloProps) {
  const uid = `p-${expression}`
  return (
    <div
      className={`${animated ? 'pablo-animated animate-float' : ''} inline-block shrink-0 ${className}`}
      style={{ width: size }}
    >
      <svg
        viewBox="0 0 200 216"
        width={size}
        height={(size * 216) / 200}
        role="img"
        aria-label={LABELS[expression]}
        className="block overflow-visible"
      >
        <defs>
          <radialGradient id={`${uid}-blush`}>
            <stop offset="0%" stopColor="#F2828D" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F2828D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Back hair (long, shaggy, down to the shoulders) */}
        <path
          d="M100 22 C154 20 184 60 180 106 C178 128 188 148 176 166 L169 157 L163 171 L155 159 L148 170 L142 152 L58 152 L52 170 L45 159 L37 171 L31 157 L24 166 C12 148 22 128 20 106 C16 60 46 20 100 22 Z"
          fill={HAIR}
        />

        {/* Body */}
        <path d="M58 150 C52 172 56 196 70 204 L130 204 C144 196 148 172 142 150 Z" fill={HAIR} />

        {/* Feet with felt claws */}
        <ellipse cx="76" cy="204" rx="17" ry="10" fill={HAIR} />
        <ellipse cx="124" cy="204" rx="17" ry="10" fill={HAIR} />
        <path d="M64 208 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 Z" fill={FELT} />
        <path d="M112 208 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 Z" fill={FELT} />

        {/* Arms */}
        {expression !== 'heart' && (
          <g>
            <ellipse cx="62" cy="172" rx="13" ry="19" fill={HAIR} transform="rotate(12 62 172)" />
            <ellipse cx="138" cy="172" rx="13" ry="19" fill={HAIR} transform="rotate(-12 138 172)" />
            <path d="M54 186 l3 6 l4 -4 l3 6 l4 -5 l2 5 l2 -8 Z" fill={FELT} />
            <path d="M146 186 l-3 6 l-4 -4 l-3 6 l-4 -5 l-2 5 l-2 -8 Z" fill={FELT} />
          </g>
        )}

        {/* Face */}
        <ellipse cx="100" cy="106" rx="48" ry="50" fill={FACE} />

        {/* Pink cheeks */}
        <ellipse cx="62" cy="122" rx="12" ry="9.5" fill={`url(#${uid}-blush)`} />
        <ellipse cx="138" cy="122" rx="12" ry="9.5" fill={`url(#${uid}-blush)`} />

        {/* Fringe (front hair) */}
        <path
          d="M48 92 C44 48 76 30 100 32 C124 30 156 48 152 92 C148 74 136 62 118 62 C110 55 90 55 82 62 C64 62 52 74 48 92 Z"
          fill={HAIR}
        />
        {/* Hair strands */}
        <g fill="none" stroke={HAIR_STRAND} strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
          <path d="M84 44 C70 52 60 66 58 82" />
          <path d="M116 44 C130 52 140 66 142 82" />
          <path d="M40 70 C32 92 32 120 38 146" />
          <path d="M160 70 C168 92 168 120 162 146" />
          <path d="M100 36 C98 44 96 50 94 56" />
        </g>

        {/* Eyes / brows */}
        <Eyes expression={expression} />

        {/* Big black muzzle */}
        <ellipse cx="100" cy="131" rx="27" ry="22.5" fill={MUZZLE} />
        <circle cx="94.5" cy="120" r="1.8" fill="#fff" />
        <circle cx="105.5" cy="120" r="1.8" fill="#fff" />

        {/* Yellow mouth */}
        <Mouth expression={expression} />

        {/* Extras */}
        {expression === 'sleepy' && (
          <g className="pablo-zzz" fill="#795B50" fontFamily="'Pixelify Sans', monospace" fontWeight="600">
            <text x="164" y="44" fontSize="22">z</text>
            <text x="178" y="28" fontSize="16">z</text>
          </g>
        )}

        {expression === 'excited' && (
          <g fill="#F2B820">
            <path className="pablo-sparkle" d="M20 42 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
            <path className="pablo-sparkle" d="M180 50 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4z" />
          </g>
        )}

        {expression === 'heart' && (
          <g>
            <path
              d="M100 198 C74 182 66 166 76 157 C84 150 95 153 100 162 C105 153 116 150 124 157 C134 166 126 182 100 198 Z"
              fill={HEART}
            />
            <path d="M82 162 C84 158 88 157 91 159" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            {/* Arms hugging the heart */}
            <ellipse cx="72" cy="172" rx="12" ry="14" fill={HAIR} />
            <ellipse cx="128" cy="172" rx="12" ry="14" fill={HAIR} />
            <path d="M74 180 l3 5 l3 -4 l3 5 l2 -7 Z" fill={FELT} />
            <path d="M126 180 l-3 5 l-3 -4 l-3 5 l-2 -7 Z" fill={FELT} />
          </g>
        )}
      </svg>
    </div>
  )
}

function Eyes({ expression }: { expression: PabloExpression }) {
  switch (expression) {
    case 'happy':
    case 'heart':
      return (
        <g fill="none" stroke={MUZZLE} strokeWidth="4.5" strokeLinecap="round">
          <path d="M67 99 Q77 87 87 99" />
          <path d="M113 99 Q123 87 133 99" />
        </g>
      )
    case 'sleepy':
      return (
        <g fill="none" stroke={MUZZLE} strokeWidth="4" strokeLinecap="round">
          <path d="M67 97 Q77 103 87 97" />
          <path d="M113 97 Q123 103 133 97" />
        </g>
      )
    case 'excited':
      return (
        <g className="pablo-eyes can-blink">
          <circle cx="78" cy="95" r="10" fill={MUZZLE} />
          <circle cx="122" cy="95" r="10" fill={MUZZLE} />
          <circle cx="74.5" cy="91.5" r="3.6" fill="#fff" />
          <circle cx="118.5" cy="91.5" r="3.6" fill="#fff" />
          <circle cx="81.5" cy="98.5" r="1.7" fill="#fff" />
          <circle cx="125.5" cy="98.5" r="1.7" fill="#fff" />
        </g>
      )
    case 'idle':
    default:
      // The signature look: flat heavy lids joined by a little frown peak.
      return (
        <g className="pablo-eyes can-blink">
          <path
            d="M65 99 L69 93 L91 93 L100 83 L109 93 L131 93 L135 99"
            fill="none"
            stroke={MUZZLE}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M91 93 L100 83 L109 93 Z" fill={MUZZLE} />
        </g>
      )
  }
}

function Mouth({ expression }: { expression: PabloExpression }) {
  const common = { fill: 'none', stroke: MOUTH, strokeWidth: 3.6, strokeLinecap: 'round' as const }
  switch (expression) {
    case 'happy':
    case 'heart':
      // Still Pablo: the frown relaxes into a tiny wobbly smile
      return <path d="M91 136 Q95.5 141 100 136 Q104.5 141 109 136" {...common} />
    case 'excited':
      return <ellipse cx="100" cy="137" rx="5.5" ry="6" fill={MOUTH} />
    case 'sleepy':
      return <path d="M93 139 Q100 134 107 139" {...common} />
    case 'idle':
    default:
      return <path d="M91 141 Q100 128 109 141" {...common} />
  }
}
