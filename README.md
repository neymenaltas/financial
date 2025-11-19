# Fund Performance Dashboard

Modern bir investment fund performans takip dashboard'u. Next.js, Zustand, React Query ve Recharts kullanılarak geliştirilmiştir.

## 🚀 Teknolojiler

- **Next.js 14** - React framework (App Router)
- **TypeScript** - Type safety
- **Zustand** - State management
- **React Query** - Data fetching & caching
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling

## 📋 Özellikler

- ✅ Fund listesi görüntüleme
- ✅ Gelişmiş filtreleme (kategori, risk, arama)
- ✅ Detaylı fund bilgileri
- ✅ Top 10 Contribution Performance chart
- ✅ Performance timeline chart
- ✅ URL-based routing
- ✅ React Query ile cache yönetimi
- ✅ Zustand ile state management
- ✅ Responsive tasarım
- ✅ Loading states
- ✅ Error handling

## 🏗️ Proje Yapısı

```
fund-performance-dashboard/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Ana sayfa (liste)
│   ├── providers.tsx        # React Query provider
│   └── funds/
│       └── [id]/
│           └── page.tsx     # Detay sayfası
├── components/              # React components
│   ├── FundList.tsx        # Liste component
│   ├── FundCard.tsx        # Card component
│   ├── charts/
│   │   ├── TopContributionChart.tsx
│   │   └── PerformanceChart.tsx
│   └── ui/
│       ├── LoadingSpinner.tsx
│       └── ErrorMessage.tsx
├── lib/                     # Core logic
│   ├── api/
│   │   ├── fake-backend.ts  # Mock API
│   │   └── queries.ts       # React Query hooks
│   ├── store/
│   │   └── fundStore.ts     # Zustand store
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   └── utils/
│       └── formatters.ts    # Utility functions
└── public/                  # Static files
```

## 🛠️ Kurulum

### 1. Projeyi İndir

```bash
cd fund-performance-dashboard
```

### 2. Bağımlılıkları Yükle

```bash
npm install
```

### 3. Development Server'ı Başlat

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç.

## 📦 Kullanılan Paketler

```json
{
  "dependencies": {
    "next": "14.0.4",
    "react": "^18.2.0",
    "zustand": "^4.4.7",
    "@tanstack/react-query": "^5.15.0",
    "recharts": "^2.10.3"
  }
}
```

## 🎯 Ana Özellikler Detayları

### State Management (Zustand)

- Seçili fund ID'si
- Filter state (kategori, risk)
- LocalStorage ile persist

### Data Fetching (React Query)

- Automatic caching
- Stale-while-revalidate strategy
- Error ve loading states
- DevTools entegrasyonu

### Charts (Recharts)

1. **Top Contribution Chart**
   - Bar chart
   - Pozitif/negatif değerler
   - Custom tooltip
   - Color coding

2. **Performance Chart**
   - Line chart
   - Time series data
   - Reference line (0%)
   - Custom tooltip

### Fake Backend

- 5 adet mock fund
- Dinamik contribution data
- Gerçekçi performance data
- Network delay simulation

## 🔧 Geliştirme

### Component Ekleme

```bash
# Yeni component
touch components/YourComponent.tsx
```

### Yeni Sayfa Ekleme

```bash
# App router
mkdir -p app/your-route
touch app/your-route/page.tsx
```

### Store Genişletme

`lib/store/fundStore.ts` dosyasını düzenle:

```typescript
export const useFundStore = create<FundStore>()((set) => ({
  // Yeni state
  yourState: null,
  
  // Yeni action
  setYourState: (value) => set({ yourState: value }),
}));
```

## 📱 Responsive Tasarım

- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

## 🚀 Production Build

```bash
npm run build
npm start
```

## 📝 Script'ler

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - ESLint check

## 🎨 Özelleştirme

### Renkler

`tailwind.config.ts` dosyasından renkleri özelleştir.

### Chart Stilleri

`components/charts/` içindeki chart componentlerini düzenle.

### Mock Data

`lib/api/fake-backend.ts` dosyasından mock data'yı değiştir.

## 🐛 Debugging

### React Query DevTools

Development modda otomatik olarak açılır. Sayfanın alt kısmında React Query icon'una tıkla.

### Zustand DevTools

Redux DevTools extension ile kullanılabilir.

## 📚 Daha Fazla Bilgi

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Documentation](https://tanstack.com/query)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Recharts Documentation](https://recharts.org)

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing`)
5. Pull Request açın

## 📄 Lisans

MIT License
