# Harmonia Mundi — mağaza öncesi mobil test, V24
Mevcut web sürümünü değiştirmeden yerel kaynakları iOS ve Android uygulamalarına paketleyen Capacitor 8 tabanlı kaynak projesi. Başlangıç uygulama kimliği: `com.harmoniamundi.floweressences` (mağazalarda uygunluğu henüz doğrulanmadı). Web kütüphanesi aynı kalır.

## Tekrarlanabilir derleme
Node 22+, JDK 21, Android SDK 36; iOS için macOS ve Xcode 26+.
- `cd mobile && npm ci`
- `npm run android` : web arşivi, yerel köprü, Android projesi, ikon ve bildirim kaynakları hazırlanır.
- `npm run ios` : aynı arşiv, Swift Package Manager tabanlı Xcode projesi ve privacy manifest hazırlanır.
- `cd android && ./gradlew assembleDebug bundleRelease` : debug APK ve imzasız release AAB.
- `xcodebuild -project ios/App/App.xcodeproj -scheme App -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build` : imzasız simülatör derlemesi.

GitHub Actions, Android ve iOS simülatör test derlemeleri üretir. Android debug APK yalnız test içindir; AAB üretim için imzalanmalı, iOS için Apple Developer Team ve sertifika ile gerçek cihaz/TestFlight arşivi oluşturulmalıdır. Herkese açık Actions artefaktlarına kişisel veri veya sertifika eklenmez.

## Özellikler ve sınırlar
- Arşiv, günlük, yerel rehber, gökyüzü, ritüeller ve bilim bölümü içine gömülü; dış görsel/müzik/makale bağlantıları ağ gerektirir.
- Yerel bildirim: kullanıcı açıkça izin verdiğinde seçtiği İstanbul saatli ritüel/Ay uyarılarını 14 gün için planlar. Ayarlar değiştiğinde yeniden planlamak gerekir; kişisel etkinlikler için mevcut takvim aktarımı kullanılır. Kesin alarm izni istenmez.
- Orijinal ikon kullanılır; yeni çizim değil, yalnız boyutlandırma. Yedekleme 4 kişisel kategori (günlük, favoriler, etkinlikler, eşzamanlılık); erişim kodu ve doğum verileri yok. Cihazlar arası hesap eşitleme veya otomatik bulut yedeği yok.
- Çevrimiçi AI mevcut web pilotunun CORS/özel erişim kodu kısıtı nedeniyle yerel mağaza testinde kapalı. Arşiv asistanı çalışır. Genel kullanıcı AI'sı için ayrı kullanıcı kimliği, sunucu tarafı kota ve bütçe, kötüye kullanım önlemleri ve işleme beyanı gerekir. Web pilotunun kodu ve Cloudflare ayarları değiştirilmedi.
- Genel kullanıcı hesabı, ücretli üyelik, satın alma veya abonelik henüz yok. Uygulama ücretsiz test içindir. Yayıncının doğruladığı yasal bilgiler ve platform politikaları olmadan satış entegre edilmemelidir.

## Mağaza hazırlık kontrolü (taslak)
Önerilen mağaza adı: Harmonia Mundi Flower Essences (Apple başlık sınırı ve marka uygunluğu kontrol edilmeli); kısa ad: Harmonia Mundi.
Alt başlık: Botanik ve ritüel kütüphanesi.
Açıklama: Bitkiler, doğal taşlar, sembolik ritüeller, tarifler ve kaynaklı araştırmaları tek kütüphanede keşfet. Ay ajandası, kişisel gözlem günlüğü, favoriler ve çevrimdışı arama ile günlük doğa pratiğini oluştur. Bilimsel bulguları tarihsel sembolizmden ayırır.
Kategori önerisi: Referans veya Eğitim; yayıncı onaylamalı.
Gizlilik: https://defneepan-code.github.io/harmonia-mundi/privacy.html
Kullanım: https://defneepan-code.github.io/harmonia-mundi/terms.html

Yayın öncesinde:
1. Yayıncı kimliği/şirket, destek e-postası ve mağaza hesapları kullanıcı tarafından doğrulanır.
2. Android gerçek cihaz testi ve (yeni kişisel Play hesaplarında geçerli) 12 testçi/14 günlük kapalı test; TestFlight ile iPhone testi.
3. App Store privacy etiketi/Play Data Safety, yaş sınıflandırması, hak sahipliği, mağaza metni, ekran görüntüleri, gizlilik ve destek iletişimi; barındırma/AI/görsel sağlayıcı veri uygulamaları doğrulanır. Gizlilik bildirimi mevcut gerçek uygulamaları açıklar; gerekli yasal ve mağaza uyumluluğu incelemesi tamamlanmadı.
4. Ücretli üyelik seçilecekse satın alma, abonelik iptali/geri yükleme, hesap yönetimi ve hesap silme desteklenir. Şu anda ödeme veya abonelik yoktur.
5. Apple ve Google imzalama anahtarları güvenli hesaplarda tutulur; GitHub'a, uygulamaya veya sohbet mesajlarına eklenmez.
