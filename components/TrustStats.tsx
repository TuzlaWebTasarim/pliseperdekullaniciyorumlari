const stats = [
  { value: '15.000+', label: 'Mutlu Müşteri', icon: '👥' },
  { value: '20+', label: 'Yıl Üretim Deneyimi', icon: '🏭' },
  { value: '%98', label: 'Müşteri Memnuniyeti', icon: '⭐' },
  { value: '42', label: 'Ülkeye Teslimat', icon: '🌍' },
]

export default function TrustStats() {
  return (
    <section className="bg-slate-brand py-10 lg:py-12" aria-label="İstatistikler ve güven göstergeleri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="stat-number mb-1">{s.value}</div>
              <div className="text-sm text-white/70 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
