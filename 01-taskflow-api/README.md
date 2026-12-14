# TaskFlow API – Görev Yönetim Sistemi

## Proje Hakkında

Bu proje, Software Persona sertifikalı yazılım eğitimi kapsamında geliştirilmiş bir REST API uygulamasıdır. Görevlerin oluşturulması, listelenmesi, güncellenmesi ve silinmesi amacıyla tasarlanmıştır.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- JSON
- Postman
- Visual Studio Code

## Proje Özellikleri

- Görev oluşturma, listeleme, güncelleme ve silme (CRUD)
- ID üzerinden görev sorgulama
- Görev durumu ve öncelik yönetimi
- Görev sorumlusu belirleme
- HTTP durum kodlarının kullanımı
- Hata yönetimi
- Gelen isteklerin loglanması
- Postman ile API testleri

## API Endpointleri

| Metot | Endpoint | Açıklama |
|---|---|---|
| GET | /tasks | Tüm görevleri listeler. |
| GET | /tasks/:id | Belirli bir görevi getirir. |
| POST | /tasks | Yeni görev oluşturur. |
| PUT | /tasks/:id | Mevcut görevi günceller. |
| DELETE | /tasks/:id | Görevi siler. |

## Kurulum ve Çalıştırma

Proje klasörüne giriş yapılır:

```bash
cd 01-taskflow-api
```

Gerekli bağımlılıklar yüklenir:

```bash
npm install
```

Uygulama başlatılır:

```bash
npm start
```

API adresi:

```text
http://localhost:3000
```

## Projenin Kazanımları

Bu proje kapsamında REST API mimarisi, HTTP metotları, CRUD işlemleri, middleware kullanımı, hata yönetimi ve API test süreçleri üzerine uygulamalı çalışmalar gerçekleştirilmiştir.

## Geliştirici

**Derya Kalender**

Software Persona – Yazılım Eğitimi