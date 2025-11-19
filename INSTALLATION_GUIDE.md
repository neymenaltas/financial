# ADIM ADIM ÇALIŞTIRMA REHBERİ

Bu dokuman, projeyi sıfırdan çalıştırmak için gereken tüm adımları detaylı olarak açıklar.

## 📍 ŞU ANDA NEREDEYIZ?

Proje dosya yapısı tamamen oluşturuldu. Şimdi projeyi çalıştırma zamanı!

---

## 🚀 ADIM 1: PROJE KLASÖRÜNE GİT

```bash
cd fund-performance-dashboard
```

**Ne yapıyor?**
- Terminal'de proje klasörüne geçiş yapıyoruz
- Tüm komutlar bu klasörde çalıştırılacak

---

## 📦 ADIM 2: NODE MODULES YÜKLE

```bash
npm install
```

**Ne yapıyor?**
- package.json'daki tüm bağımlılıkları yükler
- node_modules klasörü oluşturur
- Bu işlem 1-2 dakika sürebilir

**Yüklenecek paketler:**
- Next.js
- React & React DOM
- Zustand (state management)
- React Query (data fetching)
- Recharts (charts)
- TypeScript
- Tailwind CSS

**Başarılı olursa:**
```
added 312 packages, and audited 313 packages in 45s
```

---

## 🔧 ADIM 3: DEVELOPMENT SERVER'I BAŞLAT

```bash
npm run dev
```

**Ne yapıyor?**
- Next.js development server'ı başlatır
- Port 3000'de çalışır
- Hot reload aktif olur (değişiklikleri anında görürsün)

**Başarılı olursa:**
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

---

## 🌐 ADIM 4: TARAYICIDA AÇ

Tarayıcını aç ve şu adrese git:

```
http://localhost:3000
```

**Ne görmelisin?**
- Navigation bar (üst kısım)
- "Investment Funds" başlığı
- Filtre bölümü (Search, Category, Risk)
- 5 adet fund card'ı
  1. Global Equity Fund
  2. Fixed Income Stable
  3. Balanced Growth
  4. Emerging Markets
  5. Real Estate Investment

---

## 🎯 ADIM 5: ÖZELLIKLERI TEST ET

### 5.1 Filtreleme Test Et

**Search:**
1. Search kutusuna "Global" yaz
2. Sadece "Global Equity Fund" görünmeli

**Category Filter:**
1. Category dropdown'dan "Equity" seç
2. 2 fund görünmeli (Global Equity, Emerging Markets)

**Risk Filter:**
1. Risk dropdown'dan "High" seç
2. Yüksek riskli fundlar görünmeli

**Clear Filters:**
1. "Clear all filters" linkine tıkla
2. Tüm fundlar tekrar görünmeli

### 5.2 Detay Sayfasını Test Et

1. Herhangi bir fund card'ına tıkla
2. Detay sayfası açılmalı
3. URL değişmeli: `/funds/1` (ID'ye göre)

**Detay sayfasında görmemiz gerekenler:**
- Fund bilgileri (başlık, kod, açıklama)
- 4 adet istatistik card (Total Value, Performance, Category, Risk)
- Top 10 Contribution Performance chart (bar chart)
- Performance chart (line chart)
- "About This Fund" bölümü

### 5.3 Navigation Test Et

1. "Back to Funds" linkine tıkla
2. Ana sayfaya dönmeli
3. "Fund Dashboard" logosuna tıkla
4. Ana sayfaya dönmeli

---

## 🔍 ADIM 6: DEVTOOLS KONTROLÜ

### React Query DevTools

1. Sayfanın sağ alt köşesinde React Query logosu olmalı
2. Logoyu tıkla
3. Cache'deki query'leri gör:
   - `funds` (liste sayfası)
   - `funds.1` (detay sayfası, ID'ye göre)

**Ne görmemiz gerekiyor?**
- Query status (success, loading, error)
- Stale time
- Cache time
- Last updated

### Browser Console

1. F12 tuşuna bas
2. Console sekmesini aç
3. Hata olmamalı
4. API istekleri görünmeli (fake backend)

---

## 🎨 ADIM 7: CHART'LARI KONTROL ET

### Top Contribution Chart

**Özellikler:**
- 10 adet bar
- Pozitif değerler mavi tonlarda
- Negatif değerler kırmızı tonlarda
- Hover yapınca tooltip görünmeli
- Tooltip içinde:
  - Full name
  - Percentage değeri

**Test:**
1. Bir bar'ın üzerine gel
2. Tooltip görünmeli
3. "FMR ED FX ARP Model" gibi tam ismi görmeli

### Performance Chart

**Özellikler:**
- Yeşil çizgi (line chart)
- X ekseni: tarihler
- Y ekseni: percentage değerleri
- 0% referans çizgisi (gri, kesikli)
- Hover yapınca tooltip

**Test:**
1. Çizginin üzerine gel
2. Tooltip görünmeli
3. Tarih ve değer görmeli

---

## 📱 ADIM 8: RESPONSIVE TEST

### Mobile View (375px)

1. F12 > Device Toolbar (Ctrl+Shift+M)
2. iPhone SE seç
3. Kontrol et:
   - Cards 1 sütun
   - Navigation responsive
   - Charts sığıyor mu?

### Tablet View (768px)

1. iPad seç
2. Kontrol et:
   - Cards 2 sütun
   - Filter grid 3 sütun

### Desktop View (1920px)

1. Responsive Mode'u kapat
2. Kontrol et:
   - Cards 3 sütun
   - Charts geniş
   - Maksimum genişlik: 1280px (max-w-7xl)

---

## 🔥 ADIM 9: ZUSTAND STORE TEST

### Store Değerlerini Kontrol Et

1. React DevTools yükle (Chrome Extension)
2. Components sekmesine git
3. `FundList` component'ini seç
4. Hooks bölümünde `useFundStore` görmeli

**Store içinde olması gerekenler:**
- `selectedFundId`: null veya string
- `filters`: { category: '', risk: '' }

### LocalStorage Test

1. Bir filtre seç (örn: Category = "Equity")
2. Sayfayı yenile (F5)
3. Filtre seçili kalmalı (LocalStorage'dan geliyor)

**Kontrol:**
```javascript
// Console'da çalıştır
localStorage.getItem('fund-store')
// Output: '{"state":{"filters":{"category":"Equity","risk":""}}}'
```

---

## 🐛 ADIM 10: ERROR HANDLING TEST

### 1. Network Error Simülasyonu

`lib/api/fake-backend.ts` dosyasını aç ve delay fonksiyonunu değiştir:

```typescript
// Hata fırlatmak için
const delay = (ms: number) => {
  throw new Error('Network error');
};
```

**Beklenen:**
- Error message component görünmeli
- "Try Again" butonu olmalı
- Butona tıklayınca retry yapmalı

### 2. Not Found Test

URL'e manuel olarak yanlış ID gir:
```
http://localhost:3000/funds/999
```

**Beklenen:**
- Error message
- "Failed to load fund details"

---

## ⚡ ADIM 11: PERFORMANCE TEST

### Cache Kontrolü

1. Bir fund detayına git
2. "Back to Funds" ile geri dön
3. Aynı fund'a tekrar git
4. Network sekmesinde yeni istek olmamalı (cache'den gelir)

### Loading States

1. Network sekmesini aç
2. Throttling'i "Slow 3G" yap
3. Sayfa yükle
4. Loading spinner görmeli

---

## 🎓 ADIM 12: KODU ANLAMAYA ÇALIŞ

### Data Flow'u Takip Et

**Liste Sayfası:**
```
app/page.tsx
  → FundList.tsx
    → useFunds() [React Query]
      → fake-backend.ts
    → FundCard.tsx
```

**Detay Sayfası:**
```
app/funds/[id]/page.tsx
  → useFundDetails(id) [React Query]
    → fake-backend.ts
  → TopContributionChart.tsx
  → PerformanceChart.tsx
```

### State Management Flow

```
User Action
  → Zustand Action (setFilters)
    → Store Update
      → Component Re-render
        → LocalStorage Update
```

---

## 🔧 ADIM 13: ÖZELLEŞTIRME DENEYİMLERİ

### 1. Yeni Mock Fund Ekle

`lib/api/fake-backend.ts` > `mockFunds` array'ine ekle:

```typescript
{
  id: '6',
  name: 'Tech Innovation Fund',
  code: 'TIF-006',
  description: 'Technology sector focused growth fund',
  totalValue: 11200000,
  performance: 18.5,
  risk: 'High',
  category: 'Technology'
}
```

### 2. Chart Rengini Değiştir

`components/charts/PerformanceChart.tsx`:

```typescript
<Line
  stroke="#10b981" // Yeşil yerine başka renk
  // Örnek: "#3b82f6" (mavi)
/>
```

### 3. Filter Ekle

Yeni bir filter eklemek istersen (örn: Performance range):

1. `lib/types/index.ts` > FundStore'a ekle
2. `lib/store/fundStore.ts` > initial state güncelle
3. `components/FundList.tsx` > filter UI ekle
4. `components/FundList.tsx` > filter logic ekle

---

## 📚 ADIM 14: DAHA İLERİ GİTMEK İÇİN

### Önerilen İyileştirmeler

1. **Real API Entegrasyonu**
   - `lib/api/fake-backend.ts` yerine gerçek API
   - Axios veya Fetch kullan
   - Environment variables ile API URL

2. **Authentication**
   - NextAuth.js ekle
   - Protected routes
   - User-specific funds

3. **Testing**
   - Jest + React Testing Library
   - Unit tests
   - Integration tests

4. **Performance Monitoring**
   - Analytics (Google Analytics)
   - Error tracking (Sentry)
   - Performance metrics (Web Vitals)

5. **Deployment**
   - Vercel'e deploy et
   - Environment variables ayarla
   - Production build optimize et

---

## ❓ SIKÇA SORULAN SORULAR

### Port 3000 kullanımda hatası

```bash
# Farklı port kullan
npm run dev -- -p 3001
```

### Node version uyumsuzluğu

```bash
# Node version kontrol
node --version
# En az v18.17.0 olmalı
```

### TypeScript hataları

```bash
# node_modules'ü sil ve tekrar yükle
rm -rf node_modules package-lock.json
npm install
```

### Recharts render hatası

Client component olarak işaretle:
```typescript
'use client'
```

---

## ✅ BAŞARILI BİR ÇALIŞTIRMA KONTROLÜ

Tüm bunlar çalışıyorsa proje başarıyla kurulmuştur:

- [ ] `npm run dev` hatasız çalışıyor
- [ ] http://localhost:3000 açılıyor
- [ ] 5 fund card görünüyor
- [ ] Filtreler çalışıyor
- [ ] Detay sayfası açılıyor
- [ ] Charts render oluyor
- [ ] Tooltips çalışıyor
- [ ] Navigation çalışıyor
- [ ] React Query DevTools görünüyor
- [ ] Console'da hata yok
- [ ] Responsive tasarım çalışıyor

---

## 🎉 TEBRIKLER!

Projeyi başarıyla çalıştırdın. Artık kodu inceleyebilir ve özelleştirebilirsin!

**Öğrenme Kaynakları:**
- Next.js App Router
- React Query patterns
- Zustand best practices
- Recharts customization
- TypeScript with React

**İletişim:**
Sorular için README.md dosyasındaki kaynakları incele.
