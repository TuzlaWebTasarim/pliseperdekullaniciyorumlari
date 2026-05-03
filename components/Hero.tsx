const stars = Array(5).fill(0)

function PliseIllustration() {
  const folds = Array.from({ length: 19 }, (_, i) => i)
  return (
    <svg
      viewBox="0 0 360 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-sm mx-auto drop-shadow-2xl"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="344" height="444" rx="14" fill="#f4f6f8" stroke="#404e5e" strokeWidth="2.5"/>
      <rect x="8" y="8" width="344" height="52" rx="14" fill="#404e5e"/>
      <rect x="8" y="44" width="344" height="16" fill="#404e5e"/>
      <circle cx="30" cy="34" r="6" fill="#83bd81"/>
      <circle cx="50" cy="34" r="6" fill="#a8d4a6"/>
      <circle cx="70" cy="34" r="6" fill="#f0f8f0" opacity="0.6"/>
      <text x="188" y="39" textAnchor="middle" fill="white" fontSize="13" fontWeight="600" fontFamily="system-ui">Fenetre Systems — Plise Perde</text>
      <line x1="184" y1="60" x2="184" y2="448" stroke="#e2e8f0" strokeWidth="1.5"/>
      {folds.map((i) => {
        const y = 64 + i * 20
        const isLight = i % 2 === 0
        return (
          <g key={i}>
            <rect x="12" y={y} width="336" height="16" rx="1" fill={isLight ? '#83bd81' : '#a8d4a6'} opacity={0.95 - i * 0.015}/>
            <rect x="12" y={y + 15} width="336" height="2" fill="#5a9458" opacity="0.25"/>
          </g>
        )
      })}
      <line x1="330" y1="60" x2="330" y2="445" stroke="#83bd81" strokeWidth="1.5" strokeDasharray="5,4" opacity="0.7"/>
      <circle cx="330" cy="66" r="8" fill="#83bd81"/>
      <rect x="12" y="447" width="336" height="4" rx="2" fill="#404e5e" opacity="0.7"/>
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative hero-bg pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
      aria-label="Ana sayfa hero bölümü"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-pale rounded-full -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none" aria-hidden="true"/>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-pale rounded-full translate-y-1/2 -translate-x-1/2 opacity-40 pointer-events-none" aria-hidden="true"/>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Text content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-pale border border-green-light text-green-dark text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
              </svg>
              35 Doğrulanmış Kullanıcı Yorumu
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-brand leading-[1.1] tracking-tight mb-6">
              <span className="text-green-brand">Plise Perde</span>{' '}
              Kullanıcı Yorumları
            </h1>

            <p className="text-lg text-slate-light leading-relaxed mb-4 max-w-xl">
              Gerçek ev sahiplerinden, ofis yöneticilerinden ve mimarlardan{' '}
              <strong className="text-slate-brand">samimi deneyimler</strong>. Türkiye genelinde ve Avrupa&apos;nın dört bir yanından{' '}
              <a href="/" className="inner-link">plise perde montajı</a> hakkında ne söylediklerini okuyun.
            </p>
            <p className="text-base text-slate-light leading-relaxed mb-8 max-w-xl">
              <a href="/" className="inner-link">Fenetre Systems</a> tarafından üretilen{' '}
              <a href="/" className="inner-link">pliseli perde</a> ürünleri; saten, keten, honeycomb ve gece gündüz modelleriyle{' '}
              özel ölçüde üretilip adrese teslim edilir.
            </p>

            {/* Stars */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-0.5">
                {stars.map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <span className="text-slate-brand font-bold text-lg">4.97</span>
              <span className="text-slate-light text-sm">/ 5.00 · 35 değerlendirme</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="#yorumlar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-green-brand text-white font-semibold text-sm hover:bg-green-dark transition-colors shadow-md hover:shadow-lg"
              >
                Tüm Yorumları Oku
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </a>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20plise%20perde%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-brand text-slate-brand font-semibold text-sm hover:bg-slate-brand hover:text-white transition-all"
              >
                Fiyat Teklifi Al
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
            </div>

            {/* Quick trust signals */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Müşteri', value: '15.000+' },
                { label: 'Yıl Deneyim', value: '20+' },
                { label: 'Ülkeye Teslimat', value: '42' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-black text-green-brand">{s.value}</div>
                  <div className="text-xs text-slate-light font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Illustration */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xs lg:max-w-sm animate-float">
              <PliseIllustration />
              {/* Floating review card */}
              <div className="absolute -left-4 bottom-16 bg-white rounded-xl shadow-xl p-3 max-w-[200px] border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-full bg-green-brand flex items-center justify-center text-white text-xs font-bold">AK</div>
                  <div>
                    <div className="text-xs font-semibold text-slate-brand leading-none">Ayşe K.</div>
                    <div className="text-[10px] text-slate-light">Muğla</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {stars.map((_, i) => <svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                </div>
                <p className="text-[11px] text-slate-light leading-tight">&ldquo;Montaj ekibi 35 dakikada bitirdi. İz bile bırakmadı.&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="pleat-wave mt-12 lg:mt-16" aria-hidden="true">
        <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#83bd81" opacity="0.12"/>
          <path d="M0,28 C480,8 960,40 1440,28 L1440,40 L0,40 Z" fill="#83bd81" opacity="0.08"/>
        </svg>
      </div>
    </section>
  )
}
