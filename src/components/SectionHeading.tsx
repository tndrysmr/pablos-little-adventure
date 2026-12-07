import { PixelHeart } from './Decorations'

type Props = {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ eyebrow, title, subtitle }: Props) {
  return (
    <header className="mx-auto mb-8 max-w-xl text-center sm:mb-10">
      <p className="pixel-label inline-flex items-center gap-2 text-xs text-dusty-deep">
        <PixelHeart size={11} color="#DDA6AD" />
        {eyebrow}
        <PixelHeart size={11} color="#DDA6AD" />
      </p>
      <h2 className="mt-2 text-[1.75rem] leading-tight font-extrabold tracking-tight text-choco sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-[0.98rem] text-cocoa sm:text-lg">{subtitle}</p>}
    </header>
  )
}
