const steps = [
  {
    num: '01',
    title: 'Ücretsiz Ölçü & Danışmanlık',
    desc: 'WhatsApp veya telefon ile iletişime geçin. Uzmanımız mekânınıza uygun ürünü belirler, ücretsiz ölçü ziyareti planlar.',
  },
  {
    num: '02',
    title: 'Özel Ölçü Üretim',
    desc: 'Ölçü onayı sonrası Gebze tesisimizde milimetre hassasiyetiyle üretim başlar. Ortalama 3-5 iş günü üretim süresi.',
  },
  {
    num: '03',
    title: 'Teslimat & Montaj',
    desc: 'Türkiye genelinde ekiplerimiz randevuyla kurulum yapar. Yurt dışı siparişler özel paketlemeyle kargoya verilir.',
  },
  {
    num: '04',
    title: 'Garantili Kullanım',
    desc: '2 yıl garanti kapsamında. Herhangi bir sorun yaşanırsa 48 saat içinde çözüm için ekibimiz devreye girer.',
  },
]

export default function Process() {
  return (
    <section id="surec" className="py-20 lg:py-28 bg-slate-pale" aria-label="Nasıl çalışır süreci">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
            Nasıl Çalışır?
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            Siparişten Montaja 4 Adım
          </h2>
          <p className="text-slate-light max-w-xl mx-auto">
            <a href="/" className="inner-link">Plise perde montajı</a> sürecimiz baştan sona şeffaf ve zahmetsizdir.
            Sizi adım adım yönlendiriyoruz.
          </p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:flex items-start gap-0">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-start flex-1 min-w-0">
              <div className="flex flex-col items-center flex-1 min-w-0 px-2">
                {/* Step circle */}
                <div className="w-14 h-14 rounded-full bg-green-brand flex items-center justify-center flex-shrink-0 shadow-md mb-4">
                  <span className="text-white font-black text-sm">{s.num}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-brand mb-2 text-center">{s.title}</h3>
                <p className="text-xs text-slate-light text-center leading-relaxed">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="step-line mt-7 flex-shrink-0 w-8" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile: vertical list */}
        <div className="lg:hidden space-y-6">
          {steps.map((s) => (
            <div key={s.num} className="flex gap-4 bg-white rounded-2xl p-5 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-green-brand flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-sm">{s.num}</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-brand mb-1">{s.title}</h3>
                <p className="text-xs text-slate-light leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20plise%20perde%20montaj%C4%B1%20i%C3%A7in%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-green-brand text-white font-semibold text-sm hover:bg-green-dark transition-colors shadow-md"
          >
            Hemen Başlayalım
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
