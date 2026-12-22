import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Training', href: '/training' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-white/90 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex items-center rounded-md" aria-label="Ububa Technology Limited, home">
            <Logo className="text-[1.6rem] md:text-[1.75rem]" />
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-md text-[0.9375rem] font-medium text-slate-600 hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="/contact" className="hidden md:inline-flex btn-primary py-2.5 px-4 text-sm">
              Get a quote
            </a>
            <button
              className="md:hidden p-2 -mr-2 rounded-md text-ink"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-line">
          <nav className="flex flex-col px-4 py-4 gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-3 rounded-md text-ink font-medium hover:bg-mist transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="/contact" onClick={() => setMenuOpen(false)} className="mt-3 btn-primary justify-center">
              Get a quote
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
