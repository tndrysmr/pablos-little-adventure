import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Pablo from './Pablo'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'wallet', label: 'Travel Wallet' },
  { id: 'before', label: 'Before You Arrive' },
  { id: 'itinerary', label: 'Itinerary' },
  { id: 'quest', label: 'Little Quest' },
  { id: 'message', label: 'Message' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  // Highlight the section currently on screen
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-cream/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Pablo size={34} animated={false} />
          <span className="font-pixel text-[15px] leading-none font-semibold text-choco">
            Pablo's <span className="text-dusty-deep">Little</span> Adventure
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                  active === item.id ? 'bg-blush text-choco' : 'text-cocoa hover:bg-white hover:text-choco'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-choco lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <ul className="mx-4 mb-4 grid grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-soft)]">
          {NAV_ITEMS.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center gap-2 rounded-xl px-3 text-sm font-bold ${
                  active === item.id ? 'bg-blush text-choco' : 'text-cocoa active:bg-cream'
                }`}
              >
                <span className="text-xs font-extrabold text-dusty-deep">{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
