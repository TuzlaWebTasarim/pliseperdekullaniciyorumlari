export interface FAQ {
  id: number
  question: string
  answer: string
  category: string
}

export const faqs: FAQ[] = [
  {
    id: 1,
    category: 'Ürün',
    question: 'Plise perde nedir ve nasıl çalışır?',
    answer: 'Plise perde, özel kumaşın akordiyon kıvrımlarıyla katlanarak pencereye monte edildiği modern bir perde sistemidir. Üst raydan aşağı sürülerek ya da altta kalan kasanın yukarı itilmesiyle açılıp kapanır. Tek kasada bir kumaş bulunurken; gece gündüz ve düet modellerde iki farklı kumaş katmanı bir arada çalışır. Işık geçirgenliği, kumaş türüne göre tülden tam karartmaya kadar kademeli olarak değişir.',
  },
  {
    id: 2,
    category: 'Ürün',
    question: 'Honeycomb plise perde standart plise perdeden ne açıdan farklıdır?',
    answer: 'Standart plise perde tek katlı kumaştan oluşurken, honeycomb perde iki kumaş katmanı arasında petek (honeycomb) yapısında hava cepleri barındırır. Bu hava cepleri hem ısı yalıtımı hem de ses azaltma sağlar. Özellikle enerji tasarrufu hedeflenen mekânlar, soğuk iklimli bölgeler ve gürültü kontrolü gereken ofisler için önerilir. AB enerji verimliliği standartlarını karşılar.',
  },
  {
    id: 3,
    category: 'Ürün',
    question: 'Gece gündüz plise perde neden tercih edilir?',
    answer: 'Gece gündüz plise perde, tek kasa içinde tül ve blackout olmak üzere iki kumaş katmanını birleştirir. Gündüz tül katmanı indirilir; dışarıyı görürken direkt güneş engellenir. Akşam koyu katman devreye girerek tamamen mahremiyet sağlar. Özellikle yola cepheli ve komşu binalara yakın mekânlar için en işlevsel plise türüdür.',
  },
  {
    id: 4,
    category: 'Ürün',
    question: 'Yarı plise perde ile tam plise perde arasındaki fark nedir?',
    answer: 'Yarı plise perde, pencerenin yalnızca alt yarısını kapatır; üst yarı her zaman açık kalır. Mutfak ve banyo gibi alın mahremiyeti gereken ancak hava ve gün ışığına ihtiyaç duyulan mekânlar için idealdir. Tam plise perde ise pencereyi baştan sona kapsar ve ışık kontrolü ile mahremiyet konusunda tam esneklik sunar.',
  },
  {
    id: 5,
    category: 'Ürün',
    question: 'Hangi kumaş türünü tercih etmeliyim?',
    answer: 'Kumaş seçimi kullanım amacına göre belirlenir. Saten plise metalik parlaklığı ve dayanıklılığıyla ofisler ile oturma odaları için uygundur. Keten plise doğal dokusuyla yatak odası ve yazlıklara yakışır. Tül plise maksimum ışığı içeriye alırken dışarıdan içeriye görüntüyü kısıtlar. Baskılı ve desenli modeller çocuk odaları ve tasarım odaklı mekânlar için ön plana çıkar.',
  },
  {
    id: 6,
    category: 'Montaj',
    question: 'Plise perde montajı nasıl yapılır?',
    answer: 'Fenetre Systems\'in sunduğu iki montaj seçeneği mevcuttur. Çerçeve içi montajda vida veya yapışkan aparat pencere kasasına sabitlenir; duvara zarar verilmez. Çerçeve dışı montajda ise duvar veya tavana sabitleme yapılır. Profesyonel ekiplerimiz tüm Türkiye\'de yerinde montaj gerçekleştirir. Yurt dışı ve uzak bölgeler için detaylı video rehber ve yazılı kılavuz temin edilir.',
  },
  {
    id: 7,
    category: 'Montaj',
    question: 'Montaj süresi ne kadar tutar?',
    answer: 'Standart bir oda penceresi için montaj süresi 20-40 dakikadır. Birden fazla pencere veya geniş cam balkon uygulamalarında bu süre uzayabilir. Ekiplerimiz randevu saatine dakik gelir, çalışma sonrası alanı temizleyerek teslim eder. Ölçü alımı önceden yapılmışsa montaj günü her şey hazır gelir.',
  },
  {
    id: 8,
    category: 'Montaj',
    question: 'Plise perde ölçüsü nasıl alınır?',
    answer: 'Çerçeve içi montaj için pencere iç ölçüsü (en × boy) milimetre hassasiyetiyle alınır. Çerçeve dışı montajda ise istenen kaplama alanı ölçülür ve üretim payı eklenir. Ölçü hata payını ortadan kaldırmak için uzman ekibimiz ücretsiz ölçü ziyareti gerçekleştirir. Online sipariş verecekler için web sitemizde adım adım ölçü rehberi mevcuttur.',
  },
  {
    id: 9,
    category: 'Montaj',
    question: 'Pimapen (PVC) ve alüminyum doğramalara montaj yapılabilir mi?',
    answer: 'Evet. Her iki doğrama tipine de uyumlu aparatlarımız mevcuttur. Pimapen doğramalarda vida yerine yapışkan aparat kullanılabilir; bu sayede çerçeve yüzeyi zarar görmez. Alüminyum sistemlerde vida ile sabitleme tercih edilir. Montaj öncesi doğrama türü ekibimize bildirilir ve uygun aparat seçimi yapılır.',
  },
  {
    id: 10,
    category: 'Kalite & Garanti',
    question: 'Plise perde kaç yıl dayanır?',
    answer: 'Düzenli kullanım koşullarında Fenetre Systems plise perdeleri 8-12 yıl sorunsuz çalışır. Kumaşlar UV dayanımlı boyarmaddelerle işlenir; doğrudan güneş altında bile renk bozulması minimum düzeyde kalır. Mekanizmalarda kullanılan ray ve aparat sistemleri 10.000\'in üzerinde açma-kapama döngüsüne dayanacak şekilde test edilmiştir.',
  },
  {
    id: 11,
    category: 'Kalite & Garanti',
    question: 'Garanti koşulları nelerdir?',
    answer: 'Tüm Fenetre Systems plise perdeler 2 yıl üretici garantisi kapsamındadır. Garanti; malzeme ve işçilik kaynaklı kusurlara karşı geçerlidir. Normal kullanım aşınması ve mekanik hasar kapsam dışındadır. Garanti başvurusu için sipariş numarası ve fotoğraf ile müşteri hizmetlerimize ulaşmanız yeterlidir.',
  },
  {
    id: 12,
    category: 'Kalite & Garanti',
    question: 'Ürünler hangi sertifikalara sahiptir?',
    answer: 'Fenetre Systems ürünleri CE belgesine sahiptir. Kumaşlar Öko-Tex Standard 100 sertifikasını taşır; zararlı kimyasal içermez ve çocuk odaları için uygundur. Honeycomb modeller ise AB enerji verimliliği yönetmeliklerine uygunluk sertifikasına sahiptir. Bu belgeler talep üzerine müşterilerle paylaşılır.',
  },
  {
    id: 13,
    category: 'Teslimat',
    question: 'Türkiye genelinde teslimat süresi nedir?',
    answer: 'Siparişler, ölçü alımı veya online sipariş onayından itibaren 3-7 iş günü içinde hazırlanır. Kargo ile teslimatta bölgeye göre 1-3 iş günü eklenir. Montaj dahil siparişlerde randevu, ürün hazırlık süresine göre planlanır. Stok modeller için bu süre kısalabilir.',
  },
  {
    id: 14,
    category: 'Teslimat',
    question: 'Avrupa\'ya teslimat yapılıyor mu, süre ne kadar?',
    answer: 'Almanya, Hollanda, Belçika, Fransa, Avusturya, İsviçre ve diğer tüm Avrupa ülkelerine adrese teslim hizmet verilmektedir. Sipariş hazırlık süresi dahil toplam teslimat süresi 4-10 iş günüdür. Ürünler özel taşıma kutuları içinde, AB gümrük gereksinimlerine uygun şekilde paketlenir. Kargo takip numarası sipariş sonrası paylaşılır.',
  },
  {
    id: 15,
    category: 'Teslimat',
    question: 'Demonte teslim ne anlama geliyor?',
    answer: 'Demonte teslim; ürünün kurulu değil, montaj için hazır parçalar hâlinde gönderilmesi anlamına gelir. Raylar, kumaş rulosu ve tüm aparatlar eksiksiz pakette yer alır. Kılavuz ve gerekli vidalar da birlikte temin edilir. Yurt içinde montaj ekibimiz randevuyla kurulumu tamamlar; yurt dışında ise müşteri kendi montajcısını kullanabilir.',
  },
  {
    id: 16,
    category: 'Genel',
    question: 'Bayilik veya toplu sipariş imkânı var mı?',
    answer: 'Bölgesel bayilik başvuruları WhatsApp hattımız aracılığıyla alınmaktadır. Otel, ofis ve konut projeleri için toplu sipariş indirimleri mevcuttur. Bayiler için özel fiyatlandırma, numunelik süreç ve teknik destek sağlanmaktadır. Başvuru ve detaylı bilgi için +90 540 336 3873 numaralı WhatsApp hattını kullanabilirsiniz.',
  },
  {
    id: 17,
    category: 'Genel',
    question: 'Plise perde temizliği nasıl yapılır?',
    answer: 'Hafif toz için kuru mikrofiber bez veya düşük basınçlı elde kullanılan süpürge ucu yeterlidir. Daha derin temizlik gerekirse ıslak bez ile hafifçe silinir; kumaş ıslatılmaz. Kuvvetli deterjan ve çamaşır makinesinden kaçınılmalıdır. Çoğu Fenetre Systems kumaşı kir tutmaz kaplama ile üretildiğinden sık temizlik gerekmez.',
  },
  {
    id: 18,
    category: 'Genel',
    question: 'Pencere ölçüleri standart dışıysa sipariş verilebilir mi?',
    answer: 'Tüm ürünler özel ölçüye göre üretilir; standart dışı boyutlar için ek ücret uygulanmaz. Mansart (eğik) çatı pencereleri, üçgen ve trapezoidal formlar da karşılanabilmektedir. Velux marka çatı pencereleri için özel montaj aparatlarımız mevcuttur. Ölçü iletildiğinde üretim uygunluğu teknik ekip tarafından teyit edilir.',
  },
]
