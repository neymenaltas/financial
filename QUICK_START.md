# ⚡ HIZLI BAŞLANGIÇ REHBERİ

## 🎯 5 Dakikada Çalıştır

### 1️⃣ Proje Klasörüne Git
```bash
cd fund-performance-dashboard
```

### 2️⃣ Bağımlılıkları Yükle
```bash
npm install
```
⏱️ Süre: 1-2 dakika

### 3️⃣ Geliştirme Sunucusunu Başlat
```bash
npm run dev
```
⏱️ Süre: 5-10 saniye

### 4️⃣ Tarayıcıda Aç
```
http://localhost:3000
```

---

## ✅ İlk Kontroller

### Görmemiz Gerekenler:
- [ ] Navigation bar (üstte)
- [ ] "Investment Funds" başlığı
- [ ] 5 adet fund card
- [ ] Filtreleme bölümü
- [ ] Footer (altta)

### Bir Fund'a Tıkla:
- [ ] Detay sayfası açılıyor
- [ ] 2 adet chart görünüyor
- [ ] "Back to Funds" linki çalışıyor

---

## 🎨 Özelleştirme Örnekleri

### Yeni Fund Ekle
Dosya: `lib/api/fake-backend.ts`

```typescript
{
  id: '6',
  name: 'Your Fund Name',
  code: 'YFN-006',
  description: 'Fund description',
  totalValue: 10000000,
  performance: 15.0,
  risk: 'Medium',
  category: 'Your Category'
}
```

### Chart Rengini Değiştir
Dosya: `components/charts/PerformanceChart.tsx`

```typescript
<Line
  stroke="#3b82f6" // Mavi
  // veya
  stroke="#ef4444" // Kırmızı
  // veya
  stroke="#10b981" // Yeşil (mevcut)
/>
```

### Varsayılan Filter Değiştir
Dosya: `lib/store/fundStore.ts`

```typescript
filters: {
  category: 'Equity', // Varsayılan kategori
  risk: 'High',       // Varsayılan risk
}
```

---

## 🚨 Sık Karşılaşılan Sorunlar

### Port 3000 kullanımda
```bash
npm run dev -- -p 3001
# Şimdi http://localhost:3001 kullan
```

### Module bulunamadı hatası
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript hataları
```bash
npm run dev
# TypeScript hataları genelde otomatik düzelir
```

---

## 📚 Dokümanlar

- **README.md** - Genel bilgi
- **INSTALLATION_GUIDE.md** - Detaylı kurulum (önerilen)
- **PROJECT_STRUCTURE.md** - Kod yapısı
- **PROJECT_SUMMARY.md** - Proje özeti

---

## 🎓 Öğrenme Sırası

1. ✅ Projeyi çalıştır (bu guide)
2. 📖 README.md oku (genel bakış)
3. 🔍 INSTALLATION_GUIDE.md oku (detaylı test)
4. 🏗️ PROJECT_STRUCTURE.md oku (kod analizi)
5. 💻 Kodu incele ve özelleştir

---

## 🚀 Production Build

```bash
npm run build
npm start
```

---

## 📞 Yardım

Sorun yaşıyorsan:
1. Console'u kontrol et (F12)
2. INSTALLATION_GUIDE.md > Troubleshooting bölümüne bak
3. Google / Stack Overflow'da ara

---

## 🎉 Başarılar!

Herhangi bir sorun yoksa, proje artık çalışıyor! 

**Şimdi ne yapmalısın?**
→ Kodu incele, değişiklikler yap, öğren! 🚀
