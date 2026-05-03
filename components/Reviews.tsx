import { reviews, Review } from '@/data/reviews'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} yıldız`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

const flagMap: Record<string, string> = { TR: '🇹🇷', DE: '🇩🇪', BE: '🇧🇪', NL: '🇳🇱', AT: '🇦🇹' }

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-break">
      <div className="bg-white rounded-2xl border border-gray-100 hover:border-green-light hover:shadow-md transition-all duration-200 p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: review.avatarColor }}
              aria-hidden="true"
            >
              {review.initials}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-brand leading-none truncate">
                {review.name}
              </div>
              <div className="text-xs text-slate-light mt-0.5 flex items-center gap-1">
                <span>{flagMap[review.country] ?? '🌍'}</span>
                <span>{review.city}</span>
              </div>
            </div>
          </div>
          {review.verified && (
            <span className="flex-shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold text-green-dark bg-green-pale px-1.5 py-0.5 rounded-full">
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
              </svg>
              Doğrulandı
            </span>
          )}
        </div>

        {/* Stars + date */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={review.rating} />
          <span className="text-[11px] text-slate-light">{review.date}</span>
        </div>

        {/* Product badge */}
        <div className="mb-3">
          <span className="text-[10px] font-semibold bg-slate-pale text-slate-light px-2 py-0.5 rounded-full">
            {review.product}
          </span>
        </div>

        {/* Review text */}
        <blockquote className="text-sm text-slate-brand leading-relaxed">
          &ldquo;{review.text}&rdquo;
        </blockquote>
      </div>
    </article>
  )
}

export default function Reviews() {
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(2)

  return (
    <section id="yorumlar" className="py-20 lg:py-28 bg-white" aria-label="Kullanıcı yorumları">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-dark bg-green-pale px-3 py-1.5 rounded-full mb-4">
            Gerçek Kullanıcılar
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-slate-brand mb-4">
            <a href="/" className="hover:text-green-dark transition-colors">Plise Perde Kullanıcı Yorumları</a>
          </h2>
          <p className="text-slate-light max-w-2xl mx-auto mb-6">
            Türkiye&apos;nin 30&apos;dan fazla ilinden ve Avrupa&apos;dan gerçek müşterilerin{' '}
            <a href="/" className="inner-link">plise perde</a>,{' '}
            <a href="/" className="inner-link">pliseli perde</a> ve montaj deneyimleri.
            Tüm yorumlar doğrulanmış satın almaya aittir.
          </p>

          {/* Aggregate rating */}
          <div className="inline-flex items-center gap-4 bg-slate-pale rounded-2xl px-6 py-4">
            <div className="text-5xl font-black text-slate-brand leading-none">{avgRating}</div>
            <div>
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-sm text-slate-light font-medium">{reviews.length} doğrulanmış yorum</div>
            </div>
          </div>
        </div>

        {/* Masonry Reviews Grid */}
        <div className="reviews-masonry" role="feed" aria-label="Müşteri değerlendirmeleri">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-light mb-4">
            Siz de deneyiminizi paylaşmak ister misiniz?
          </p>
          <a
            href="https://wa.me/905403363873"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-green-brand text-green-dark font-semibold text-sm hover:bg-green-brand hover:text-white transition-all"
          >
            WhatsApp ile Sipariş Ver
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
