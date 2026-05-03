export interface Product {
  id: number
  name: string
  slug: string
  description: string
  features: string[]
  icon: string
  badge?: string
  category?: 'ana' | 'diger'
}

export const mainProducts: Product[] = [
  {
    id: 1,
    name: 'Plise Perde',
    slug: 'plise-perde',
    icon: 'pleats',
    description: 'Tek katlı özel kumaştan üretilen akordiyon katlı perde sistemi. Hafif ve şık yapısıyla her mekâna uyum sağlar.',
    features: ['Kolay açma-kapama', 'Çerçeve içi/dışı montaj', 'UV dayanımlı kumaş', '100+ renk seçeneği'],
    badge: 'En Çok Satan',
  },
  {
    id: 2,
    name: 'Gece Gündüz Plise Perde',
    slug: 'gece-gunduz-plise-perde',
    icon: 'daynight',
    description: 'Tek kasada tül ve karartıcı kumaşı bir arada sunan çift katmanlı sistem. Gün içinde tam esneklik.',
    features: ['Çift kumaş katmanı', 'Gündüz şeffaflık kontrolü', 'Gece tam mahremiyet', 'Aynı ray sistemi'],
    badge: 'Öne Çıkan',
  },
  {
    id: 3,
    name: 'Yarı Plise Perde Montajı',
    slug: 'yari-plise-perde-montaji',
    icon: 'half',
    description: 'Pencerenin yalnızca alt bölümünü kapatır. Mutfak ve banyo pencereleri için biçilmiş kaftan.',
    features: ['Alt kısım mahremiyet', 'Üstten açık gün ışığı', 'Kompakt yapı', 'Kolay kullanım'],
  },
  {
    id: 4,
    name: 'Tam Plise Perde Montajı',
    slug: 'tam-plise-perde-montaji',
    icon: 'full',
    description: 'Pencereyi baştan sona kapatan profesyonel sistem. Tam ışık kontrolü ve eksiksiz mahremiyet.',
    features: ['Tam pencere kapatma', 'Yüksek ışık kontrolü', 'Ofis ve konut uyumlu', 'Profesyonel montaj dahil'],
    badge: 'Popüler',
  },
  {
    id: 5,
    name: 'Saten Plise Perde',
    slug: 'saten-plise-perde',
    icon: 'satin',
    description: 'Hafif metalik parlaklığa sahip saten yüzeyli kumaş. Ofisler ve modern iç mekânlar için seçkin görünüm.',
    features: ['Metalik yüzey parlaklığı', 'Yüksek dayanıklılık', 'Kolay temizlik', 'Premium his'],
  },
  {
    id: 6,
    name: 'Tül Plise Perde',
    slug: 'tul-plise-perde',
    icon: 'tulle',
    description: 'Yarı şeffaf yapısıyla gün ışığını filtrelerken dışarıdan görüşü kısıtlayan zarif perde türü.',
    features: ['Yarı şeffaf kumaş', 'Manzaraya izin verir', 'Güneş filtresi etkisi', 'Hafif ve şık'],
  },
  {
    id: 7,
    name: 'Keten Plise Perde',
    slug: 'keten-plise-perde',
    icon: 'linen',
    description: 'Doğal keten dokusunu yansıtan organik görünümlü kumaş. Ev sıcaklığını ve doğallığı ön plana taşır.',
    features: ['Doğal keten dokusu', 'Nefes alabilir kumaş', 'Organik estetik', 'Hipo-alerjenik'],
  },
  {
    id: 8,
    name: 'Baskılı Plise Perde',
    slug: 'baskili-plise-perde',
    icon: 'print',
    description: 'Dijital baskı teknolojisiyle üretilmiş özel desenli perdeler. Çocuk odaları ve özgün dekorasyonlar için.',
    features: ['Özel dijital baskı', 'Solmaya karşı dayanımlı', 'Çocuk odası güvenli', 'Sınırsız desen'],
  },
  {
    id: 9,
    name: 'Desenli Plise Perde',
    slug: 'desenli-plise-perde',
    icon: 'pattern',
    description: 'Geometrik, botanik ve modern desen seçenekleri. Mekânın karakterini tamamlayan dekoratif pliseler.',
    features: ['Geniş desen kataloğu', 'Geometrik & botanik seçenekler', 'Mekân uyumlu tasarım', 'Estetik öncül'],
  },
]

export const otherProducts: Product[] = [
  {
    id: 10,
    name: 'Sineklik',
    slug: 'sineklik',
    icon: 'mesh',
    description: 'Sabit, rulo ve pilili tip sineklik sistemleri. Her pencere tipine uyumlu profesyonel montaj.',
    features: ['Böcek engeli', 'Hava geçişi serbest', 'Dayanıklı çerçeve', 'Kolay söküp takma'],
    category: 'diger',
  },
  {
    id: 11,
    name: 'Plise Sineklik',
    slug: 'plise-sineklik',
    icon: 'plisemesh',
    description: 'Plise sistemle katlanabilen sineklik. Kullanılmadığında görünmez, açıldığında tam koruma sağlar.',
    features: ['Katlanabilir yapı', 'Kullanılmadığında gizli', 'Ölçüye özel üretim', 'Uzun ömürlü'],
    category: 'diger',
  },
  {
    id: 12,
    name: 'Jaluzi Perde',
    slug: 'jaluzi-perde',
    icon: 'blinds',
    description: 'Alüminyum ve ahşap lamel seçenekleri. Katı ve güvenilir tasarımıyla kurumsal mekânlar için.',
    features: ['Alüminyum / ahşap lamel', 'Açı ayarlı ışık kontrolü', 'Kurumsal estetik', 'Yüksek dayanıklılık'],
    category: 'diger',
  },
  {
    id: 13,
    name: 'Düet Perde',
    slug: 'duet-perde',
    icon: 'duet',
    description: 'Şeffaf ve opak bantların dönüşümlü dizildiği zebra sistemi. Modern ofis ve ev atmosferi.',
    features: ['Şeffaf-opak bantlar', 'Sonsuz ışık ayarı', 'Modern görünüm', 'Uzaktan kumanda opsiyonu'],
    category: 'diger',
  },
  {
    id: 14,
    name: 'Honeycomb Plise Perde',
    slug: 'honeycomb-plise-perde',
    icon: 'honeycomb',
    description: 'Petek hücre yapısıyla ısı ve ses yalıtımı sağlayan premium plise sistemi. Enerji tasarrufu sertifikalı.',
    features: ['Petek hava hücresi', 'Isı yalıtımı', 'Ses azaltma', 'AB enerji sertifikası'],
    badge: 'Premium',
    category: 'diger',
  },
  {
    id: 15,
    name: 'Zip Perde',
    slug: 'zip-perde',
    icon: 'zip',
    description: 'Yan güneşliğiyle rüzgara karşı tam koruma sağlayan zip sistemi. Cam balkon ve teraslar için ideal.',
    features: ['Tam hava engeli', 'Rüzgar dayanımı', 'Cam balkon uyumlu', '4 mevsim teras kullanımı'],
    category: 'diger',
  },
]
