# ☕ Kampüs Kafe Dijital QR Menü ve Yönetim Sistemi

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi 2026-2027 Güz Yarıyılı dönem projesi kapsamında **Selim Tuğra Kayabaşı** tarafından geliştirilmektedir.

## 📌 Projenin Amacı
Kafe işletmelerinde müşterilerin masadaki QR kodu okutarak fiziksel menüye ihtiyaç duymadan içecek ve tatlıları inceleyebileceği, sipariş sepeti oluşturabileceği, masa rezervasyonu yapabileceği ve kafe yöneticisinin tarayıcı üzerinden menüdeki ürünleri yönetebileceği (ekleme, listeleme, güncelleme, silme) etkileşimli bir web uygulaması sunmaktır.

## 🛠️ Kullanılan Teknolojiler
* **HTML5** (Semantik etiketler, Tablo ve Form yapıları)
* **CSS3** (Harici stil dosyası, Flexbox, CSS Grid, Medya Sorguları)
* **JavaScript** (DOM manipülasyonu, Olaylar, Form doğrulama, `localStorage` — 6. haftadan itibaren eklenecektir)

## 📂 Sayfa Yapısı (Site Haritası)
* `index.html` - Ana Sayfa, Karşılama Alanı ve Kafe Tanıtım Kartları
* `menu.html` - Kategorili Dijital QR Menü Kartları ve İçecek Boyut/Kalori/Fiyat Tablosu
* `sepet.html` - Müşteri Sipariş Sepeti ve Masa Sipariş Onay Formu
* `rezervasyon.html` - Müşteri Masa Rezervasyon Formu
* `yonetim.html` - Kafe Yöneticisi Ürün Ekleme ve Yönetim Paneli

## 📅 Haftalık Geliştirme Günlüğü (Güncellemeler)

### 1. Hafta
* Proje konusu belirlendi ve GitHub deposu ile `README.md` dosyası oluşturuldu.
* 5 sayfalık (`index.html`, `menu.html`, `sepet.html`, `rezervasyon.html`, `yonetim.html`) temel HTML5 iskeleti semantik etiketlerle (`header`, `nav`, `main`, `section`, `footer`) kuruldu.
* Tüm sayfalar arasında geçiş sağlayan ortak navigasyon menüsü (`<nav>`) oluşturuldu.
* Harici `style.css` dosyası sayfaya bağlanarak temel renk, yazı tipi ve kenar boşluğu stilleri eklendi.

### 2. Hafta
* `menu.html` sayfasının içerikleri detaylandırıldı; Sıcak İçecekler, Soğuk İçecekler ve Tatlılar kategorileri eklendi.
* Teknik isterlerde zorunlu olan HTML tablo yapısı (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`) kullanılarak "İçecek Boyut, Kalori ve Fiyat Tablosu" oluşturuldu.
* `style.css` dosyasına ürün listesi ve `border-collapse` tablo stilleri eklendi.

### 3. Hafta
* `rezervasyon.html`, `yonetim.html` ve `sepet.html` sayfalarının içerikleri detaylandırıldı.
* Masa rezervasyonu ve ürün yönetim paneli için zorunlu HTML form elemanları (`<form>`, `<label>`, `<input type="text/tel/date/time/number">`, `<select>`, `<textarea>`, `<button>`) eklendi.
* `style.css` dosyasına form grupları, blok etiketler ve etkileşimli buton stilleri eklendi.

### 4. Hafta
* Sayfa düzenleri modernleştirilerek `style.css` dosyasında **CSS Flexbox** ve **CSS Grid** yapılarına geçildi.
* `header` menü hizalaması, sticky footer yapısı ve ana sayfadaki 3 tanıtım kartı (`.bilgi-kapsayici`) **Flexbox** ile düzenlendi.
* `menu.html` sayfasındaki ürün listeleri **CSS Grid** (`grid-template-columns: repeat(2, 1fr)`) ile 2 sütunlu kart düzenine dönüştürüldü.

### 5. Hafta
* Mobil cihaz uyumluluğunu (responsive tasarım) sağlamak için `style.css` dosyasına **`@media (max-width: 768px)`** medya sorguları eklendi.
* Küçük ekranlarda üst menü linklerinin, ana sayfa tanıtım kartlarının ve 2 sütunlu menü kartlarının tek sütun halinde alt alta dizilmesi sağlandı.
* `menu.html` içerisindeki tablo `.tablo-kapsayici` (`overflow-x: auto`) içine alınarak mobil ekranlarda yatay kaydırılabilir hale getirildi.

## 🚀 Proje Nasıl Açılır ve Çalıştırılır?
Proje tamamen istemci taraflı çalışmaktadır; herhangi bir sunucu veya veritabanı kurulumu gerektirmez:

1. Bu depoyu bilgisayarınıza indirin (`Code` -> `Download ZIP`) veya klonlayın.
2. Proje klasörünü **Visual Studio Code (VS Code)** editörü ile açın.
3. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğine tıklayarak veya doğrudan `index.html` dosyasını web tarayıcınızda açarak çalıştırabilirsiniz.
