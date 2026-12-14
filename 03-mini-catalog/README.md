# Mini Catalog – Mobil Ürün Kataloğu

## Proje Hakkında

Mini Catalog, Software Persona sertifikalı yazılım eğitimi kapsamında Flutter ve Dart kullanılarak geliştirilmiş bir mobil ürün kataloğu uygulamasıdır.

Uygulama, kullanıcıların ürünleri incelemesine, kategorilere göre filtrelemesine, ürün detaylarını görüntülemesine ve sepete ürün eklemesine olanak sağlar.

## Kullanılan Teknolojiler

- Flutter 3.50.1
- Dart 3.14.0
- Material Design 3
- JSON
- Android Studio
- Android Emulator
- Visual Studio Code

## Proje Özellikleri

- Ana sayfa ve tanıtım bannerı
- Ürün kataloğu
- Ürün arama
- Kategori bazlı filtreleme
- GridView ile ürün listeleme
- Ürün detayları ve teknik özellikler
- Sepete ürün ekleme ve çıkarma
- Ürün miktarını artırma ve azaltma
- Toplam sepet tutarını hesaplama
- Sepetteki ürün sayısını gösterme
- Sayfalar arası navigasyon
- Yerel JSON dosyasından veri okuma

## Proje Klasör Yapısı

```text
lib/
├── models/
├── screens/
├── services/
├── theme/
├── widgets/
└── main.dart

assets/
├── data/
└── images/

screenshots/
```

## Kurulum ve Çalıştırma

Proje klasörüne giriş yapılır:

```bash
cd 03-mini-catalog
```

Gerekli bağımlılıklar yüklenir:

```bash
flutter pub get
```

Android Studio üzerinden Android emülatörü başlatılır.

Uygulama çalıştırılır:

```bash
flutter run
```

## Ekran Görüntüleri


## Ekran Görüntüleri

### Ana Sayfa

<img src="screenshots/01_anasayfa.png" width="280" alt="Ana Sayfa">

### Ürün Kataloğu

<img src="screenshots/02_product_sayfası.png" width="280" alt="Ürün Kataloğu">

### Ürün Detayları

<img src="screenshots/03_product_detail_sayfası.png" width="280" alt="Ürün Detayları">

### Sepet

<img src="screenshots/04_cart_sayfası.png" width="280" alt="Sepet">


## Veri Kaynağı

Ürün verileri ve görselleri WantAPI üzerinden sağlanmıştır.

- https://wantapi.com/products.php

Ürün verileri yerel JSON dosyasında saklanmaktadır. Ürün görsellerinin görüntülenmesi için internet bağlantısı gereklidir.

## Projenin Kazanımları

Bu proje kapsamında Flutter widget yapısı, mobil arayüz tasarımı, JSON veri işleme, sayfalar arası navigasyon, nesne yönelimli programlama ve durum yönetimi üzerine uygulamalı çalışmalar gerçekleştirilmiştir.

## Geliştirici

**Derya Kalender**

Software Persona – Yazılım Eğitimi