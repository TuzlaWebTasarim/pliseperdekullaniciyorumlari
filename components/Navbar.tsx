'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Ürünler', href: '#urunler' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'Nasıl Çalışır', href: '#surec' },
  { label: 'Hizmet Bölgeleri', href: '#bolge' },
  { label: 'SSS', href: '#sss' },
  { label: 'İletişim', href: '#iletisim' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group" aria-label="Fenetre Systems Ana Sayfa">
            <div className="w-9 h-9 rounded-lg bg-green-brand flex items-center justify-center flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="2" width="18" height="18" rx="3" stroke="white" strokeWidth="1.5"/>
                <line x1="2" y1="7" x2="20" y2="7" stroke="white" strokeWidth="1.5"/>
                <line x1="2" y1="10.5" x2="20" y2="10.5" stroke="white" strokeWidth="1.2" opacity="0.7"/>
                <line x1="2" y1="14" x2="20" y2="14" stroke="white" strokeWidth="1.5"/>
                <line x1="2" y1="17.5" x2="20" y2="17.5" stroke="white" strokeWidth="1" opacity="0.5"/>
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-800 text-slate-brand tracking-tight" style={{ fontWeight: 800 }}>
                Fenetre<span className="text-green-brand">.</span>
              </span>
              <span className="block text-[10px] text-slate-light uppercase tracking-widest">Systems</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Ana navigasyon">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-slate-brand hover:text-green-dark transition-colors duration-200 relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-green-brand rounded-full transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+905403363873"
              className="flex items-center gap-2 text-sm font-semibold text-slate-brand hover:text-green-dark transition-colors"
            >
              <svg className="w-4 h-4 text-green-brand" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              +90 540 336 3873
            </a>
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20plise%20perde%20hakkında%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm font-semibold bg-green-brand text-white hover:bg-green-dark transition-colors shadow-sm"
            >
              WhatsApp&apos;a Yaz
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menüyü aç/kapat"
            aria-expanded={open}
            className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 rounded-lg hover:bg-green-pale transition-colors"
          >
            <span className={`w-5 h-0.5 bg-slate-brand rounded-full transition-all duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-slate-brand rounded-full transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-slate-brand rounded-full transition-all duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobil navigasyon">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-brand hover:bg-green-pale hover:text-green-dark transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="tel:+905403363873"
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-brand hover:bg-green-pale"
              >
                <svg className="w-4 h-4 text-green-brand" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                Ara: +90 540 336 3873
              </a>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20plise%20perde%20hakkında%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-green-brand text-white"
              >
                WhatsApp&apos;a Yaz
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
