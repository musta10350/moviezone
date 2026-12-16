# Movie Zone

İzleyip sevdiğim filmleri tanıttığım kişisel bir film listesi sitesi.
Web Teknolojileri dersi dönem ödevi için hazırlandı (Seçenek A, bireysel).

**Öğrenci:** Mustafa Gündüz

**Canlı site:** https://musta10350.github.io/moviezone/

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Giriş bölümü, haftanın filmi, son eklenen filmler |
| Filmler | `filmler.html` | Altı filmlik liste; türe göre filtre ve arama |
| İletişim | `iletisim.html` | Film önerisi formu ve iletişim bilgileri |

Üç sayfa da aynı üst menüyü ve alt bilgiyi kullanır, menüdeki bağlantılarla sayfalar arasında geçiş yapılır.

## Kullanılan teknolojiler

- **HTML5:** `header`, `nav`, `main`, `section`, `article`, `figure`, `blockquote`, `address`, `footer` gibi anlamsal etiketler; `required`, `minlength`, `type="email"` ile form kontrolü
- **CSS3:** CSS değişkenleri, Flexbox, Grid, `transform` ile döndürülmüş afişler, `:checked` ile JavaScript'siz mobil menü, `:user-invalid` ile form uyarıları, `@media` ile tablet ve telefon uyumu
- **JavaScript (az miktarda):** filmler sayfasındaki tür filtresi ve arama, formdaki teşekkür mesajı
- **Font:** Başlıklarda Oswald (Google Fonts), metinlerde Georgia

## Tasarım

Eski sinema dergisi ve afişlerinden esinlendim: koyu zemin, krem rengi yazı ve sinema ışıklarını andıran tek bir sarı vurgu rengi. Başlıklarda afişlerdeki gibi dar ve büyük harfli bir font, okunması kolay olsun diye metinlerde serif font kullandım.

## Klasör yapısı

```
moviezone/
├── index.html
├── filmler.html
├── iletisim.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/        film afişleri
└── README.md
```
