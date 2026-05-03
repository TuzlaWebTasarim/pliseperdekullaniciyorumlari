const values = [
  {
    title: "Türkiye'de Üretim",
    desc: 'Gebze/Kocaeli tesisimizde Avrupa standartlarında hammadde ile özel ölçü üretim yapılır. Her parça sevkiyat öncesi kalite kontrolden geçer.',
    bg: 'bg-green-pale',
    iconBg: 'bg-green-brand',
    iconPath: 'M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21',
  },
  {
    title: "Avrupa'ya Adrese Teslim",
    desc: '4-10 iş günü içinde Almanya, Hollanda, Belçika, Fransa ve tüm AB ülkelerine kapıya teslim. AB gümrük uyumlu paketleme ve takip numarası.',
    bg: 'bg-slate-pale',
    iconBg: 'bg-slate-brand',
    iconPath: 'M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5',
  },
  {
    title: '2 Yıl Garanti',
    desc: 'CE belgeli, Öko-Tex sertifikalı kumaşlar. 10.000+ açma-kapama döngüsüne dayanıklı mekanizma. Kusur bildiriminde 48 saat içinde çözüm taahhüdü.',
    bg: 'bg-green-pale',
    iconBg: 'bg-green-dark',
    iconPath: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
  },
  {
    title: 'Özel Ölçü Üretim',
    desc: 'Milimetre hassasiyetinde özel ölçü üretim. Mansart çatı pencereleri, Velux ve atipik formlar dahil. Standart dışı ölçü için ek ücret uygulanmaz.',
    bg: 'bg-slate-pale',
    iconBg: 'bg-slate-brand',
    iconPath: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5',
  },
]

export default function BrandValue() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-label="Marka değerleri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: copy */}
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
              Neden Fenetre Systems?
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-6 leading-tight">
              20 Yılı Aşkın Üretim Deneyimi ile{' '}
              <a href="/" className="inner-link">Plise Perde</a> Sektörünün Lideri
            </h2>
            <p className="text-slate-light leading-relaxed mb-6">
              1999 yılından bu yana 15.000&apos;den fazla müşteriye hizmet verdik. Türkiye genelinde profesyonel montaj ekiplerimizle,{' '}
              <a href="/" className="inner-link">plise perde montajı</a> konusunda tam hizmet sunuyoruz.
              Yurt dışındaki Türk vatandaşları ve uluslararası müşterilerimize ise adrese teslim ile ulaşıyoruz.
            </p>
            <p className="text-slate-light leading-relaxed mb-8">
              <a href="/" className="inner-link">Pliseli perde</a> üretiminde kullandığımız tüm kumaşlar CE ve
              Öko-Tex sertifikalıdır. Honeycomb modeller AB enerji verimliliği standartlarını karşılar.
              Her ürün özel ölçüde üretilir; katalog dışı boyutlar için ek ücret yoktur.
            </p>
            <a
              href="https://www.fenetresystems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-dark hover:text-slate-brand transition-colors"
            >
              Fenetre Systems&apos;i ziyaret et
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/>
              </svg>
            </a>
          </div>

          {/* RIGHT: value cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className={`${v.bg} rounded-2xl p-5`}>
                <div className={`${v.iconBg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={v.iconPath}/>
                  </svg>
                </div>
                <h3 className="text-sm font-bold text-slate-brand mb-2">{v.title}</h3>
                <p className="text-xs text-slate-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
