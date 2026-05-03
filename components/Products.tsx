import React from 'react'
import { mainProducts, otherProducts } from '@/data/products'

const productIcons: Record<string, React.ReactElement> = {
  pleats: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20,26,32].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#83bd81"/>)}
    </svg>
  ),
  daynight: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#83bd81"/>)}
      {[26,32,38].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#404e5e" opacity="0.5"/>)}
    </svg>
  ),
  half: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      <rect x="8" y="4" width="32" height="18" rx="2" fill="#e8f5e8" opacity="0.5"/>
      {[26,32,38].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#83bd81"/>)}
    </svg>
  ),
  full: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20,26,32,38].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#83bd81"/>)}
    </svg>
  ),
  satin: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20,26,32].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="url(#satinGrad)"/>)}
      <defs><linearGradient id="satinGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#83bd81"/><stop offset="50%" stopColor="#a8d4a6"/><stop offset="100%" stopColor="#83bd81"/></linearGradient></defs>
    </svg>
  ),
  tulle: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20,26,32].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#83bd81" opacity="0.35"/>)}
    </svg>
  ),
  linen: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#faf7f0"/>
      {[8,14,20,26,32].map(y => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill="#c9b99a"/>)}
    </svg>
  ),
  print: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,14,20,26,32].map((y, i) => <rect key={y} x="8" y={y} width="32" height="4" rx="1" fill={i % 2 === 0 ? '#83bd81' : '#5a9458'}/>)}
    </svg>
  ),
  pattern: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,18,28,38].map(y => <rect key={y} x="8" y={y} width="32" height="6" rx="1" fill="#83bd81" opacity="0.8"/>)}
      {[13,23,33].map(y => <rect key={y} x="8" y={y} width="32" height="2" rx="1" fill="#a8d4a6" opacity="0.5"/>)}
    </svg>
  ),
  honeycomb: (
    <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
      <rect x="4" y="4" width="40" height="40" rx="8" fill="#f0f8f0"/>
      {[8,20,32].map((y,i) => [8,20,32].map(x => (
        <polygon key={`${x}-${y}`} points={`${x+6},${y} ${x+10},${y+3} ${x+10},${y+9} ${x+6},${y+12} ${x+2},${y+9} ${x+2},${y+3}`} fill={i%2===0 ? '#83bd81' : '#a8d4a6'} opacity="0.8"/>
      )))}
    </svg>
  ),
}

function ProductCard({ product }: { product: typeof mainProducts[0] }) {
  return (
    <div className="product-snap bg-white rounded-2xl border border-gray-100 hover:border-green-brand hover:shadow-lg transition-all duration-300 p-5 group">
      <div className="mb-4 group-hover:scale-105 transition-transform duration-200">
        {productIcons[product.icon] ?? <div className="w-10 h-10 bg-green-pale rounded-lg"/>}
      </div>
      {product.badge && (
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-green-brand text-white px-2 py-0.5 rounded-full mb-2">
          {product.badge}
        </span>
      )}
      <h3 className="text-sm font-bold text-slate-brand mb-2 leading-tight">
        <a href="/" className="hover:text-green-dark transition-colors">{product.name}</a>
      </h3>
      <p className="text-xs text-slate-light leading-relaxed mb-3">{product.description}</p>
      <ul className="space-y-1">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-1.5 text-xs text-slate-light">
            <svg className="w-3 h-3 text-green-brand flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
            </svg>
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Products() {
  return (
    <section id="urunler" className="py-20 lg:py-28 bg-white" aria-label="Ürün kataloğu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">Ürün Kataloğu</span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            <a href="/" className="hover:text-green-dark transition-colors">Plise Perde</a> Modellerimiz
          </h2>
          <p className="text-slate-light max-w-2xl mx-auto leading-relaxed">
            Her mekân için farklı ışık, mahremiyet ve estetik ihtiyacı vardır.{' '}
            <strong className="text-slate-brand">Fenetre Systems</strong> ürün ailesi, bu çeşitliliği tek çatı altında karşılar.
            Tümü özel ölçüde üretilir; Türkiye ve Avrupa&apos;ya adrese teslim edilir.
          </p>
        </div>

        {/* Ana Ürünler */}
        <div className="mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-light mb-6">Ana Ürünler</h3>
          <div className="products-scroll grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {mainProducts.map((p) => <ProductCard key={p.id} product={p}/>)}
          </div>
        </div>

        {/* Diğer Ürünler */}
        <div className="mt-14">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-light mb-6">Diğer Ürünlerimiz</h3>
          <div className="products-scroll grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherProducts.map((p) => <ProductCard key={p.id} product={p}/>)}
          </div>
        </div>

        {/* Internal link bar */}
        <div className="mt-12 p-6 bg-green-pale rounded-2xl">
          <p className="text-sm text-slate-brand text-center leading-relaxed">
            <a href="/" className="inner-link">Plise perde</a> ·{' '}
            <a href="/" className="inner-link">Pliseli perde</a> ·{' '}
            <a href="/" className="inner-link">Plise perde montajı</a> ·{' '}
            <a href="/" className="inner-link">Gece gündüz plise perde</a> ·{' '}
            <a href="/" className="inner-link">Honeycomb plise perde</a> ·{' '}
            <a href="/" className="inner-link">Saten plise perde</a> ·{' '}
            <a href="/" className="inner-link">Keten plise perde</a> ·{' '}
            <a href="/" className="inner-link">Tül plise perde</a> ·{' '}
            <a href="/" className="inner-link">Tam plise perde montajı</a> ·{' '}
            <a href="/" className="inner-link">Yarı plise perde</a>
          </p>
        </div>
      </div>
    </section>
  )
}
