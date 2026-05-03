const productLinks = [
  { label: 'Plise Perde', href: '/' },
  { label: 'Pliseli Perde', href: '/' },
  { label: 'Plise Perde Montajı', href: '/' },
  { label: 'Gece Gündüz Plise Perde', href: '/' },
  { label: 'Honeycomb Plise Perde', href: '/' },
  { label: 'Saten Plise Perde', href: '/' },
  { label: 'Keten Plise Perde', href: '/' },
  { label: 'Tül Plise Perde', href: '/' },
  { label: 'Tam Plise Perde Montajı', href: '/' },
  { label: 'Yarı Plise Perde', href: '/' },
]

const infoLinks = [
  { label: 'Kullanıcı Yorumları', href: '#yorumlar' },
  { label: 'SSS', href: '#sss' },
  { label: 'Hizmet Bölgeleri', href: '#bolge' },
  { label: 'Nasıl Çalışır?', href: '#surec' },
  { label: 'Uygulama Alanları', href: '#urunler' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/FenetreSystems/',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/fenetresystems/',
    icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@FenetreSystems',
    icon: 'M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-dark text-white/70" aria-label="Site alt bilgi">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-4" aria-label="Fenetre Systems ana sayfa">
              <div className="w-9 h-9 rounded-lg bg-green-brand flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <rect x="2" y="2" width="18" height="18" rx="3" stroke="white" strokeWidth="1.5"/>
                  <line x1="2" y1="7" x2="20" y2="7" stroke="white" strokeWidth="1.5"/>
                  <line x1="2" y1="10.5" x2="20" y2="10.5" stroke="white" strokeWidth="1.2" opacity="0.7"/>
                  <line x1="2" y1="14" x2="20" y2="14" stroke="white" strokeWidth="1.5"/>
                  <line x1="2" y1="17.5" x2="20" y2="17.5" stroke="white" strokeWidth="1" opacity="0.5"/>
                </svg>
              </div>
              <div>
                <span className="block text-sm font-black text-white tracking-tight">Fenetre<span className="text-green-brand">.</span></span>
                <span className="block text-[10px] text-white/40 uppercase tracking-widest">Systems</span>
              </div>
            </a>
            <p className="text-xs leading-relaxed mb-4">
              1999&apos;dan bu yana Türkiye ve Avrupa&apos;ya özel ölçü{' '}
              <a href="/" className="text-green-light hover:text-white transition-colors font-medium">plise perde</a>{' '}
              üretimi ve montajı.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-green-brand flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Ürünler</h3>
            <ul className="space-y-2">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-xs hover:text-green-light transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Bilgi</h3>
            <ul className="space-y-2">
              {infoLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-xs hover:text-green-light transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="iletisim-bilgi">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+905403363873" className="flex items-center gap-2 text-xs hover:text-green-light transition-colors">
                  <svg className="w-4 h-4 text-green-brand flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                  </svg>
                  +90 540 336 3873
                </a>
              </li>
              <li>
                <a href="mailto:info@fenetresystems.com" className="flex items-center gap-2 text-xs hover:text-green-light transition-colors">
                  <svg className="w-4 h-4 text-green-brand flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                  </svg>
                  info@fenetresystems.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <svg className="w-4 h-4 text-green-brand flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                </svg>
                <span>Cumhuriyet Mah. 2233 Sok. No:4/A, Gebze / Kocaeli</span>
              </li>
              <li>
                <a
                  href="https://www.fenetresystems.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs hover:text-green-light transition-colors"
                >
                  <svg className="w-4 h-4 text-green-brand flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"/>
                  </svg>
                  www.fenetresystems.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 text-center sm:text-left">
            © {year} Fenetre Systems. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-white/40 text-center sm:text-right">
            Bu site{' '}
            <a href="/" className="text-green-light hover:text-white transition-colors">plise perde</a> ve{' '}
            <a href="/" className="text-green-light hover:text-white transition-colors">pliseli perde</a> kullanıcı yorumlarını içermektedir.
          </p>
        </div>
      </div>
    </footer>
  )
}
