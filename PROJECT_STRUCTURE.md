# PROJE YAPISI DETAYLI DÖKÜMAN

Bu dokuman, projedeki her dosyanın ne işe yaradığını detaylı olarak açıklar.

---

## 📂 ROOT SEVIYE DOSYALAR

### package.json
**Amaç:** Proje bağımlılıkları ve script'ler
**İçerik:**
- Dependencies: Next.js, React, Zustand, React Query, Recharts
- DevDependencies: TypeScript, Tailwind, ESLint
- Scripts: dev, build, start, lint

### tsconfig.json
**Amaç:** TypeScript konfigürasyonu
**Önemli ayarlar:**
- `strict: true` - Strict type checking
- `paths: {"@/*": [".*"]}` - Path alias (@/)
- `jsx: "preserve"` - JSX for Next.js

### tailwind.config.ts
**Amaç:** Tailwind CSS konfigürasyonu
**Özellikler:**
- Content paths (hangi dosyalarda Tailwind kullanılır)
- Theme extensions (custom colors, etc.)

### next.config.js
**Amaç:** Next.js konfigürasyonu
**Ayarlar:**
- `reactStrictMode: true` - Geliştirme uyarıları
- `swcMinify: true` - Optimize build

### postcss.config.js
**Amaç:** PostCSS konfigürasyonu (Tailwind için gerekli)

### .gitignore
**Amaç:** Git'e commit edilmeyecek dosyalar
- node_modules
- .next
- .env.local

---

## 📁 /app KLASÖRÜ (Next.js App Router)

### app/layout.tsx
**Amaç:** Root layout component
**Özellikler:**
- HTML wrapper
- Navigation bar
- Footer
- Providers wrapper (React Query)
- Global styles import

**Component Hiyerarşisi:**
```
<html>
  <body>
    <Providers>
      <nav> Navigation </nav>
      <main> {children} </main>
      <footer> Footer </footer>
    </Providers>
  </body>
</html>
```

### app/page.tsx
**Amaç:** Ana sayfa (liste sayfası)
**Render:**
- FundList component'ini render eder
**URL:** `/`

### app/providers.tsx
**Amaç:** React Query Provider wrapper
**Özellikler:**
- QueryClient oluşturma
- Default options (staleTime, cacheTime)
- DevTools aktifleştirme

**Neden client component?**
- React Query hooks kullanıyor
- State yönetimi yapıyor

### app/funds/[id]/page.tsx
**Amaç:** Fund detay sayfası (dynamic route)
**Props:**
- `params: { id: string }` - URL'den gelen ID
**Özellikler:**
- useFundDetails hook kullanır
- Loading/Error states
- Charts render eder
**URL:** `/funds/1`, `/funds/2`, etc.

**Component Yapısı:**
```
- Breadcrumb (Back to Funds)
- Fund Header (başlık, stats)
- Stats Grid (4 cards)
- TopContributionChart
- PerformanceChart
- About Section
```

### app/globals.css
**Amaç:** Global CSS styles
**İçerik:**
- Tailwind directives (@tailwind)
- Custom utilities (line-clamp)
- Global styles (body antialiasing)

---

## 📁 /components KLASÖRÜ

### components/FundList.tsx
**Amaç:** Fund listesi ve filtreleme
**State:**
- `searchQuery` - Local search state
- `filters` - Zustand store'dan
**Hooks:**
- `useFunds()` - React Query
- `useFundStore()` - Zustand

**Component Yapısı:**
```
- Header (başlık, açıklama)
- Filters (search, category, risk)
- Results count
- Fund Grid (FundCard array)
```

**Filtreleme Mantığı:**
1. API'den tüm fundları al
2. Search query ile filtrele
3. Category ile filtrele
4. Risk ile filtrele
5. Sonucu render et

### components/FundCard.tsx
**Amaç:** Tek bir fund card component
**Props:**
- `fund: Fund` - Fund objesi
**Özellikler:**
- Link wrapper (detay sayfasına yönlendirir)
- Hover effects
- Stats display (value, performance)
- Risk badge
- Category badge

**Visual Layout:**
```
┌────────────────────────┐
│ Name            [Risk] │
│ Code                   │
│ Description            │
├────────────────────────┤
│ Total Value | Perf.    │
│ $15.4M     | +12.5%   │
├────────────────────────┤
│ [Category Badge]       │
└────────────────────────┘
```

### components/charts/TopContributionChart.tsx
**Amaç:** Top 10 contribution bar chart
**Props:**
- `data: ContributionData[]`
**Recharts Components:**
- `BarChart` - Ana container
- `Bar` - Barlar
- `XAxis` - X ekseni (fund names)
- `YAxis` - Y ekseni (percentages)
- `Tooltip` - Custom tooltip
- `CartesianGrid` - Grid çizgileri

**Color Logic:**
```typescript
value > 0.4  → blue-400 (açık mavi)
value > 0.2  → blue-300
value > 0    → blue-200
value > -0.2 → red-300
else         → red-500 (koyu kırmızı)
```

**Tooltip İçeriği:**
- Full name (tam isim)
- Percentage değeri (formatlanmış)

### components/charts/PerformanceChart.tsx
**Amaç:** Performance line chart (zaman serisi)
**Props:**
- `data: PerformanceData`
**Recharts Components:**
- `LineChart` - Ana container
- `Line` - Çizgi (yeşil)
- `XAxis` - Tarihler
- `YAxis` - Percentages
- `ReferenceLine` - 0% çizgisi
- `Tooltip` - Custom tooltip

**X Axis Format:**
- Input: "2023-05-15"
- Output: "May '23"

**Line Style:**
- Stroke: Green (#10b981)
- Width: 2px
- Type: monotone (smooth curve)
- No dots (sadece hover'da)

### components/ui/LoadingSpinner.tsx
**Amaç:** Yüklenme spinner component
**Props:**
- `size?: 'sm' | 'md' | 'lg'`
**Özellikler:**
- Tailwind animations (animate-spin)
- Blue gradient border
- Centered layout

**Kullanım Yerleri:**
- Liste sayfası (ilk yükleme)
- Detay sayfası (data fetch)
- Genel loading states

### components/ui/ErrorMessage.tsx
**Amaç:** Hata mesajı component
**Props:**
- `message?: string` - Hata mesajı
- `retry?: () => void` - Retry fonksiyonu
**Özellikler:**
- Error icon (SVG)
- Customizable message
- Optional retry button

**Visual Layout:**
```
   [X Icon]
    Error
  Error message
  [Try Again]
```

---

## 📁 /lib KLASÖRÜ (Core Logic)

### lib/types/index.ts
**Amaç:** TypeScript type definitions
**Types:**

1. **Fund**
   - Temel fund bilgileri
   - id, name, code, description
   - totalValue, performance, risk, category

2. **ContributionData**
   - Top contribution chart datası
   - name (kısa), fullName, value

3. **PerformanceDataPoint**
   - Tek bir zaman noktası
   - date, value, timestamp

4. **PerformanceData**
   - Tüm performance verisi
   - fundName, data array, currentValue, changePercent

5. **FundStore**
   - Zustand store tipi
   - State ve actions

6. **API Response Types**
   - FundListResponse
   - FundDetailResponse

### lib/api/fake-backend.ts
**Amaç:** Mock API implementation
**Mock Data:**
- 5 adet fund
- Her fund için farklı özellikler

**Functions:**

1. **getFunds()**
   - Tüm fundları döner
   - Delay: 300ms
   - Return: FundListResponse

2. **getFundById(id)**
   - Tek fund döner
   - Delay: 200ms
   - Return: Fund | null

3. **getFundDetails(id)**
   - Fund + charts data
   - Delay: 400ms
   - Return: FundDetailResponse | null

4. **searchFunds(query)**
   - Arama yapar
   - Name, code, category'de arar
   - Delay: 250ms

**Helper Functions:**

1. **generateContributions()**
   - Random contribution data üretir
   - 10 adet item
   - Pozitif ve negatif değerler

2. **generatePerformanceData()**
   - Zaman serisi data üretir
   - 2023-01-01 → 2024-11-19
   - Trend + volatility + seasonality

### lib/api/queries.ts
**Amaç:** React Query hooks
**Query Keys:**
```typescript
funds: ['funds']
fundDetail: ['funds', id]
fundSearch: ['funds', 'search', query]
```

**Hooks:**

1. **useFunds()**
   - Tüm fundları çeker
   - staleTime: 5 dakika
   - gcTime: 10 dakika

2. **useFundDetails(id)**
   - Fund detayını çeker
   - enabled: !!id (ID varsa çalış)
   - staleTime: 3 dakika

3. **useSearchFunds(query)**
   - Arama yapar
   - enabled: query.length > 0
   - staleTime: 2 dakika

**Cache Strategy:**
- Stale data kullan, background'da refresh et
- 10 dakika cache'de tut
- Window focus'ta refresh yapma

### lib/store/fundStore.ts
**Amaç:** Zustand store
**State:**
- `selectedFundId` - Seçili fund (şu an kullanılmıyor)
- `filters` - { category, risk }

**Actions:**
- `setSelectedFundId(id)` - Fund seç
- `setFilters(filters)` - Filtreleri güncelle

**Middleware:**
1. **devtools** - Redux DevTools ile debug
2. **persist** - LocalStorage'a kaydet
   - Key: 'fund-store'
   - Sadece filters persist edilir

**Selectors:**
```typescript
useSelectedFundId() // Optimized selector
useFilters() // Optimized selector
```

### lib/utils/formatters.ts
**Amaç:** Formatting utility functions

**Functions:**

1. **formatCurrency(value)**
   - Input: 15420000
   - Output: "$15,420,000"

2. **formatPercent(value, decimals)**
   - Input: 12.5
   - Output: "+12.50%"

3. **formatDate(dateString)**
   - Input: "2023-05-15"
   - Output: "May 15, 2023"

4. **getRiskColor(risk)**
   - Low → green classes
   - Medium → yellow classes
   - High → red classes

5. **getPerformanceColor(value)**
   - Positive → text-green-600
   - Negative → text-red-600
   - Zero → text-gray-600

6. **truncate(text, maxLength)**
   - Metni kısaltır
   - "..." ekler

---

## 🔄 DATA FLOW DİYAGRAMLARI

### Liste Sayfası Flow

```
User visits "/"
    ↓
app/page.tsx renders
    ↓
<FundList /> component
    ↓
useFunds() hook (React Query)
    ↓
Check cache
    ├─ Hit  → Return cached data
    └─ Miss → Call fake-backend.getFunds()
                  ↓
              Return data
                  ↓
              Update cache
                  ↓
              Render <FundCard /> for each fund
```

### Detay Sayfası Flow

```
User clicks fund card
    ↓
Navigate to "/funds/1"
    ↓
app/funds/[id]/page.tsx renders
    ↓
Extract id from params
    ↓
useFundDetails(id) hook
    ↓
Check cache
    ├─ Hit  → Return cached data
    └─ Miss → Call fake-backend.getFundDetails(id)
                  ↓
              Generate contributions data
              Generate performance data
                  ↓
              Return combined data
                  ↓
              Update cache
                  ↓
              Render charts
```

### Filtreleme Flow

```
User changes filter
    ↓
setFilters() (Zustand action)
    ↓
Update store state
    ↓
Trigger persist middleware
    ↓
Save to LocalStorage
    ↓
FundList re-renders
    ↓
Apply filters to data
    ↓
Render filtered results
```

---

## 🎨 STYLING SİSTEMİ

### Tailwind Utilities

**Spacing:**
- `p-{n}` - Padding
- `m-{n}` - Margin
- `gap-{n}` - Grid/Flex gap

**Colors:**
- `bg-{color}-{shade}` - Background
- `text-{color}-{shade}` - Text
- `border-{color}-{shade}` - Border

**Layout:**
- `flex`, `grid` - Display
- `items-center`, `justify-between` - Alignment
- `max-w-7xl` - Max width (1280px)

**Responsive:**
- `md:` - 768px+
- `lg:` - 1024px+
- Example: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

### Component Styles

**Cards:**
```css
bg-white
rounded-lg
shadow-sm
hover:shadow-md
transition-shadow
```

**Buttons:**
```css
px-4 py-2
bg-blue-600
text-white
rounded-lg
hover:bg-blue-700
```

**Inputs:**
```css
px-4 py-2
border border-gray-300
rounded-lg
focus:ring-2 focus:ring-blue-500
```

---

## 🧪 TESTING NOKTALARI

### Unit Tests (önerilir)

1. **Formatters:**
   - formatCurrency
   - formatPercent
   - getRiskColor

2. **Fake Backend:**
   - getFunds
   - getFundDetails
   - Filter logic

### Integration Tests (önerilir)

1. **Fund List:**
   - Render test
   - Filter test
   - Search test

2. **Fund Detail:**
   - Navigation test
   - Charts render
   - Error states

---

## 📚 ÖĞRENME KAYNAKLARI

### Her Dosya İçin

1. **layout.tsx**
   → Next.js Layouts Documentation

2. **providers.tsx**
   → React Query Setup Guide

3. **Charts**
   → Recharts API Documentation

4. **Zustand Store**
   → Zustand Getting Started

5. **Type Definitions**
   → TypeScript Handbook

---

## 🎯 PRATİK EGZERSİZLER

### Seviye 1: Basit

1. Yeni bir mock fund ekle
2. Card'ın rengini değiştir
3. Loading spinner'ın boyutunu değiştir

### Seviye 2: Orta

1. Yeni bir filter ekle (Performance range)
2. Chart'ın renklerini değiştir
3. Sorting fonksiyonu ekle (performance'a göre sırala)

### Seviye 3: İleri

1. Pagination ekle (sayfa başı 10 fund)
2. Export to PDF fonksiyonu ekle
3. Gerçek API entegrasyonu yap

---

Bu dokuman, projedeki her dosyanın ne işe yaradığını ve birbirleriyle nasıl ilişkilendiğini detaylı olarak açıklar. Kod okumaya başlarken bu dokuman rehber olarak kullanılabilir.
