const apps = [
  {
    title: 'Yatak Odası',
    desc: 'Karartıcı plise ile tam uyku konforu. Işık geçirgenliği sıfıra indirilir. Keten ve saten kumaş seçenekleri.',
    color: 'bg-slate-brand',
    tag: 'Karartıcı',
  },
  {
    title: 'Mutfak',
    desc: 'Yarı plise ile alt pencere kapalı, üst açık. Nem ve ısıya dayanıklı kumaş. Kolayca temizlenir.',
    color: 'bg-green-brand',
    tag: 'Yarı Plise',
  },
  {
    title: 'Salon / Oturma Odası',
    desc: 'Gece gündüz plise ile hem mahremiyet hem ışık kontrolü. Geniş cam yüzeyler için ideal.',
    color: 'bg-slate-light',
    tag: 'Gece Gündüz',
  },
  {
    title: 'Ofis & Toplantı Odası',
    desc: 'Parlama önleyici tül plise. Ekrana yansıma olmadan doğal ışık. Kurumsal görünüm.',
    color: 'bg-green-dark',
    tag: 'Tül / Saten',
  },
  {
    title: 'Banyo',
    desc: 'Neme ve kire karşı dayanımlı özel kumaşlar. Mahremiyet sağlarken havalandırmaya izin verir.',
    color: 'bg-slate-brand',
    tag: 'Nem Dayanımlı',
  },
  {
    title: 'Bebek & Çocuk Odası',
    desc: 'Öko-Tex sertifikalı, çocuk güvenli kumaşlar. Gündüz uyku için tam karartma seçeneği.',
    color: 'bg-green-brand',
    tag: 'Güvenli Kumaş',
  },
  {
    title: 'Cam Balkon & Teras',
    desc: 'Zip perde ile rüzgara tam direnç. 4 mevsim kullanım. Teras alanını yaşam alanına dönüştürür.',
    color: 'bg-slate-light',
    tag: 'Zip Perde',
  },
  {
    title: 'Çatı & Velux Pencereler',
    desc: 'Eğik çatı pencerelerine özel mekanizma. Velux uyumlu aparatlar. Güneş ve ışık tam kontrolü.',
    color: 'bg-green-dark',
    tag: 'Özel Montaj',
  },
]

export default function Applications() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Uygulama alanları">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
            Uygulama Alanları
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            Her Mekâna Uygun{' '}
            <a href="/" className="inner-link">Plise Perde</a> Çözümü
          </h2>
          <p className="text-slate-light max-w-2xl mx-auto">
            <a href="/" className="inner-link">Pliseli perde</a> sistemleri yalnızca pencereler için değil;
            çatı pencereleri, cam balkonlar ve ofis bölmeleri için de profesyonelce uygulanır.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {apps.map((a) => (
            <div key={a.title} className="group relative rounded-2xl overflow-hidden aspect-square">
              <div className={`absolute inset-0 ${a.color} opacity-90`}/>
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/70 mb-1">{a.tag}</span>
                <h3 className="text-sm font-bold text-white mb-1">{a.title}</h3>
                <p className="text-[11px] text-white/80 leading-tight hidden sm:block">{a.desc}</p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200"/>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
