# Todo App

React ve Tailwind CSS kullanılarak geliştirilmiş, görevleri yönetmeyi kolaylaştıran basit ve modern bir Todo uygulaması. Uygulama, görevleri tarayıcının LocalStorage alanında saklayarak sayfa yenilendiğinde verilerin korunmasını sağlar.

## Özellikler

- **Görev Ekleme:** Yeni görevler oluşturabilme.
- **Görev Listeleme:** Eklenen tüm görevleri görüntüleyebilme.
- **Görev Düzenleme:** Mevcut görevlerin açıklamalarını güncelleyebilme.
- **Görev Silme:** İstenmeyen görevleri silebilme.
- **Tamamlandı İşaretleme:** Görevleri tamamlandı veya aktif olarak işaretleyebilme.
- **Görev Filtreleme:** Tüm görevleri, aktif görevleri veya tamamlanan görevleri ayrı ayrı görüntüleyebilme.
- **İlerleme Takibi:** Tamamlanan görevlerin yüzdesini ve toplam görev sayısını görüntüleyebilme.
- **Veri Saklama:** Görevleri LocalStorage kullanarak tarayıcıda saklayabilme.
- **Responsive Tasarım:** Farklı ekran boyutlarına uyumlu kullanıcı arayüzü.

## Kullanılan Teknolojiler

- React.js
- JavaScript
- Tailwind CSS
- LocalStorage
- React Hot Toast
- React Icons
- Vite

## Ekran Görüntüleri
<div align="center">
  <img src="screenshots/frontend-1.png" width="800" />
  <br />
  <img src="screenshots/frontend-2.png" width="800" />
  <br />
  <img src="screenshots/frontend-3.png" width="800" /> </div>

## Kurulum

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edebilirsiniz.

**1. Repoyu klonlayın:**

```bash
git clone https://github.com/EmirhanKzlts/softwarepersona-frontend-project
```

**2. Proje klasörüne gidin:**

```bash
cd softwarepersona-frontend-project
```

**3. Gerekli paketleri yükleyin:**

```bash
npm install
```

**4. Uygulamayı başlatın:**

```bash
npm run dev
```

Uygulama, terminalde belirtilen yerel adres üzerinden görüntülenebilir.

## Proje Yapısı

```text
softwarepersona-frontend-project/
├── public/
├── screenshots/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Veri Saklama

Uygulamada herhangi bir backend veya veritabanı kullanılmamaktadır.
Görevler, tarayıcının LocalStorage özelliği aracılığıyla saklanır. Böylece sayfa yenilense bile eklenen görevler korunur.

## Canlı Demo

[Todo App'i Görüntüle](https://softwarepersona-frontend-project.netlify.app/)
