import { ArrowUp } from 'lucide-react'
import { PixelHeart, PixelPaw } from './Decorations'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white/60 px-4 py-10 text-center sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <PixelPaw size={14} color="#795B50" />
          <PixelHeart size={14} color="#DDA6AD" />
          <PixelPaw size={14} color="#795B50" />
        </div>
        <p className="text-sm text-cocoa">
          Made with too much coffee and one very demanding supervisor.
          <br />
          Pekanbaru · December 2026
        </p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-choco hover:text-dusty-deep">
          <ArrowUp size={15} aria-hidden="true" />
          Back to the top
        </a>
      </div>
    </footer>
  )
}
