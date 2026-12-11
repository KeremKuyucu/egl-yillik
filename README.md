# 📚 EGL Yıllık 2026

> [!NOTE]
> **Proje Durumu: Arşivlendi / Yayından Kaldırıldı**  
> Bu platform Ertuğrulgazi Lisesi 2026 mezunları için amacını tamamladığı için canlı site kapatılmıştır. Kaynak kod ve son veritabanı şeması (kullanıcı verisi olmadan) açık kaynak referans ve kendi dönemi için kurulum yapmak isteyenlere şablon olması amacıyla saklanmaktadır; aktif bakım yapılmamaktadır.

**EGL Yıllık**, Bilecik Ertuğrulgazi Lisesi 2026 mezunları için geliştirilmiş dijital bir lise yıllığı platformudur. Anı yazma, anonim mesaj bırakma, sınıf içi anket oylamaları, fotoğraf galerisi ve geleceğe mektup özelliklerini tek bir web uygulamasında birleştirir.

![Durum: Arşivlendi](https://img.shields.io/badge/Durum-Arşivlendi-lightgrey)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React 19](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Database-green?logo=supabase)
![TailwindCSS v4](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?logo=tailwind-css)

## 📸 Ekran Görüntüleri

| Ana Sayfa (Dashboard) | Sınıf Anketleri |
| :---: | :---: |
| ![Ana Sayfa](docs/screenshots/dashboard.png) | ![Sınıf Anketleri](docs/screenshots/surveys.png) |

| Anonim Mesaj | Geleceğe Mektup |
| :---: | :---: |
| ![Anonim Mesaj](docs/screenshots/anonymous.png) | ![Geleceğe Mektup](docs/screenshots/future-me.png) |

| Profil Sayfası | Giriş Ekranı |
| :---: | :---: |
| ![Profil Sayfası](docs/screenshots/profile.png) | ![Giriş Ekranı](docs/screenshots/login.png) |

<sub>Ekran görüntüleri demo hesabı üzerinden alınmıştır; gerçek öğrenci verisi içermez.</sub>

## ✨ Özellikler

### 👤 Kullanıcı Deneyimi
- **Kişiselleştirilmiş Dashboard**: Günlük selamlamalar, anlık istatistikler, görev ilerlemesi ve son teslim tarihi geri sayımı.
- **Profil Sistemi**: Kullanıcı rozetleri (unvanlar), sınıf bilgisi ve aktivite özeti.
- **Anı Kutusu**:
  - Arkadaşlarına açık veya **anonim** olarak anı yazma ve düzenleme.
  - **Gizli Kasa**: Mezuniyet gününe kadar kilitli kalan, kullanıcıya yazılmış anılar.
  - **Geleceğe Mektup**: Gelecekte açılmak üzere kendine not bırakma özelliği.
- **Fotoğraf Galerisi**: Yıllıkta yer alacak anı fotoğraflarının paylaşıldığı ve incelendiği alan.

### 🗳️ Anket & Etkileşim
- **Sınıf İçi Oylama**: "En Çalışkan", "En Yardımsever", "En Yaratıcı" gibi kategorilerde oylama.
- **Öneri Sistemi**: Kullanıcıların yeni anket kategorileri önerebilmesi.
- **Canlı İstatistikler**: Katılım oranları ve anket ilerleme durumu.
- **Geri Bildirim Sistemi**: Kullanıcıların soru, hata ve önerilerini doğrudan yönetime iletebilmesi.

### 🛡️ Yönetim & Güvenlik
- **Rol Tabanlı Erişim Kontrolü (RBAC)**:
  - Özel roller oluşturulabilir ve yetkiler atanabilir.
  - Alt yetkili, kendi seviyesindeki veya üstündeki rolleri düzenleyemez.
  - Yetkisi olmayan bir kullanıcı o yetkiyi başkasına veremez.
- **Kapsamlı Gözetim ve Loglama**: Anı görüntülemeleri, oy erişimleri ve kritik sistem işlemlerinin detaylı kayıtları (`text-access-log`, `vote-access-log`, `logs`).
- **Veri Güvenliği**: Supabase Auth entegrasyonu ve Row Level Security (RLS) politikaları.
- **Uzaktan Güvenlik Kilitleri**: Kayıt olma, anı yazma veya düzenleme gibi işlemler yönetim panelinden anlık olarak kapatılabilir.

## 🛠️ Teknoloji Yığını

- **Framework**: Next.js 16 (App Router)
- **Dil**: TypeScript
- **UI Kütüphanesi**: React 19, Shadcn/ui, Radix UI
- **Stil**: Tailwind CSS v4
- **Veritabanı & Auth**: Supabase (PostgreSQL + Auth + Storage)
- **E-posta Servisi**: Resend
- **Dağıtım**: Vercel

## 🚀 Kendi Kurulumun (Self-Host)

Projeyi kendi okulun veya dönemin için çalıştırmak istersen aşağıdaki adımları izleyebilirsin:

### 1. Depoyu Klonla ve Bağımlılıkları Kur

```bash
git clone https://github.com/KeremKuyucu/egl-yillik.git
cd egl-yillik
pnpm install
```

### 2. Veritabanı Şemasını Uygula

Yeni bir [Supabase](https://supabase.com/) projesi oluşturduktan sonra projenin son veritabanı şemasını SQL Editor veya `psql` üzerinden yükle:

- **Güncel tam şema (verisiz):** [`supabase/backup/11.12.2026-backup.sql`](supabase/backup/11.12.2026-backup.sql)
- Alternatif olarak aşamalı geçişler [`supabase/migrations/`](supabase/migrations/) klasöründe yer almaktadır.

> Şema dosyası yalnızca tabloları, fonksiyonları, tetikleyicileri ve RLS politikalarını içerir; hiçbir kişisel veri barındırmaz.

### 3. Ortam Değişkenlerini Ayarla

[`env.example`](env.example) dosyasını `.env.local` olarak kopyalayıp kendi anahtarlarını gir:

```env
NEXT_PUBLIC_SUPABASE_URL="https://<proje-ref>.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="<anon-key>"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="<publishable-key>"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

SUPABASE_SERVICE_ROLE_KEY="<service-role-key>"

UNSUB_SECRET="<rastgele-gizli-anahtar>"
RESEND_API_KEY="<resend-api-key>"
```

### 4. Uygulamayı Başlat

```bash
# Geliştirme ortamı
pnpm dev

# Üretim derlemesi
pnpm build
pnpm start
```

## 📄 Lisans

Bu proje [GNU General Public License v3.0](LICENSE) ile lisanslanmıştır.

---
**Geliştirici**: [Kerem Kuyucu](https://github.com/KeremKuyucu)
