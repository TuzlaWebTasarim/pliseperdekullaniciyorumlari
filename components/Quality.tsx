const comparison = [
  { feature: 'Özel ölçü üretim', plise: true, jaluzi: true, stor: false },
  { feature: 'UV dayanımlı kumaş', plise: true, jaluzi: false, stor: true },
  { feature: 'Isı yalıtımı (Honeycomb)', plise: true, jaluzi: false, stor: false },
  { feature: 'Bakım kolaylığı', plise: true, jaluzi: false, stor: true },
  { feature: 'Toz tutmama', plise: true, jaluzi: false, stor: true },
  { feature: 'Çerçeve içi montaj', plise: true, jaluzi: true, stor: true },
  { feature: 'Gece gündüz seçeneği', plise: true, jaluzi: false, stor: true },
  { feature: 'Hem açık hem kapalı konum', plise: true, jaluzi: true, stor: false },
  { feature: 'Öko-Tex sertifikalı', plise: true, jaluzi: false, stor: false },
  { feature: '8-12 yıl ömür', plise: true, jaluzi: false, stor: false },
]

function Check({ val }: { val: boolean }) {
  return val ? (
    <svg className="w-5 h-5 text-green-brand mx-auto" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
    </svg>
  ) : (
    <svg className="w-5 h-5 text-gray-300 mx-auto" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd"/>
    </svg>
  )
}

export default function Quality() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Kalite karşılaştırması">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
            Kalite Karşılaştırması
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            <a href="/" className="inner-link">Plise Perde</a> vs. Jaluzi vs. Stor Perde
          </h2>
          <p className="text-slate-light max-w-xl mx-auto">
            Neden <a href="/" className="inner-link">pliseli perde</a> tercih ediliyor?
            Özellik bazlı karşılaştırmayla karar verin.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
          <table className="w-full min-w-[480px]" role="table" aria-label="Perde karşılaştırma tablosu">
            <thead>
              <tr className="bg-slate-brand text-white">
                <th className="text-left px-4 py-3 text-sm font-semibold w-1/2">Özellik</th>
                <th className="text-center px-4 py-3 text-sm font-semibold">
                  <span className="flex flex-col items-center">
                    <span>Plise Perde</span>
                    <span className="text-green-light text-[10px] font-normal">Fenetre Systems</span>
                  </span>
                </th>
                <th className="text-center px-4 py-3 text-sm font-semibold">Jaluzi</th>
                <th className="text-center px-4 py-3 text-sm font-semibold">Stor Perde</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-pale/50'}>
                  <td className="px-4 py-3 text-sm text-slate-brand font-medium">{row.feature}</td>
                  <td className="px-4 py-3"><Check val={row.plise}/></td>
                  <td className="px-4 py-3"><Check val={row.jaluzi}/></td>
                  <td className="px-4 py-3"><Check val={row.stor}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-light text-center mt-4">
          Karşılaştırma, standart seri ürünler baz alınarak hazırlanmıştır.
          Ürün özellikleri modele göre değişebilir.
        </p>
      </div>
    </section>
  )
}
