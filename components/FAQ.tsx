'use client'

import { useState } from 'react'
import { faqs } from '@/data/faq'

const categories = ['Tümü', 'Ürün', 'Montaj', 'Kalite & Garanti', 'Teslimat', 'Genel']

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('Tümü')

  const filtered = activeCategory === 'Tümü'
    ? faqs
    : faqs.filter((f) => f.category === activeCategory)

  return (
    <section id="sss" className="py-20 lg:py-28 bg-slate-pale" aria-label="Sıkça sorulan sorular">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
            SSS
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-slate-light max-w-xl mx-auto">
            <a href="/" className="inner-link">Plise perde</a>,{' '}
            <a href="/" className="inner-link">plise perde montajı</a> ve{' '}
            <a href="/" className="inner-link">pliseli perde</a> fiyatları hakkında
            merak ettiğiniz tüm sorulara burada yanıt bulabilirsiniz.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeCategory === c
                  ? 'bg-green-brand text-white shadow-sm'
                  : 'bg-white text-slate-light hover:bg-green-pale hover:text-green-dark'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-3" role="list">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm"
                role="listitem"
                itemScope
                itemType="https://schema.org/Question"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <span className="text-sm font-semibold text-slate-brand leading-snug" itemProp="name">
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                      isOpen ? 'bg-green-brand rotate-45' : 'bg-slate-pale'
                    }`}
                  >
                    <svg
                      className={`w-3 h-3 transition-colors ${isOpen ? 'text-white' : 'text-slate-light'}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                    </svg>
                  </span>
                </button>

                <div
                  id={`faq-answer-${faq.id}`}
                  className={`faq-body ${isOpen ? 'open' : ''}`}
                  itemScope
                  itemType="https://schema.org/Answer"
                >
                  <div className="px-5 pb-5 border-t border-gray-50 pt-4">
                    <p className="text-sm text-slate-light leading-relaxed" itemProp="text">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-10 text-center bg-white rounded-2xl p-8 border border-gray-100">
          <h3 className="text-lg font-bold text-slate-brand mb-2">Sorunuzu bulamadınız mı?</h3>
          <p className="text-sm text-slate-light mb-6">
            WhatsApp hattımızdan veya telefonla uzmanlarımıza danışabilirsiniz.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/905403363873"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-green-brand text-white font-semibold text-sm hover:bg-green-dark transition-colors"
            >
              WhatsApp&apos;a Yaz
            </a>
            <a
              href="tel:+905403363873"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border-2 border-slate-brand text-slate-brand font-semibold text-sm hover:bg-slate-brand hover:text-white transition-all"
            >
              +90 540 336 3873
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
