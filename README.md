# Egyptian Gold & Silver Price Calculator

A single-page web application built with Next.js that calculates the total value of gold and silver in Egyptian Pounds (EGP). Optimized for the Egyptian market with support for making charges (مصنعية), hallmark fees (دمغة), and VAT calculations.

## Features

- **Real-time Egyptian Market Prices**: Fetches current gold and silver prices from multiple APIs
  - GoldPriceZ (primary) - Native EGP support with karat-specific prices
  - GoldAPI.io (with API key) - Direct EGP prices for all karats
  - Metals.live (fallback) - Real-time spot prices converted to EGP
- **Multi-Karat Support**:
  - Gold: 24K, 22K, 21K (most common in Egypt), 18K, 14K, or custom percentage
  - Silver: 999 Fine, 970, 925 Sterling, 900 Coin, 800, or custom percentage
- **Egyptian Market Pricing**:
  - Making charges (المصنعية) by product type: bars, jewelry, designer brands
  - Hallmark fees (الدمغة): 8-11 EGP per gram per Egyptian Stamp Authority
  - VAT (14%) on making charges only
  - Gold Pound (جنيه ذهب) equivalent calculation
- **Smart Caching**: Caches prices for 15 minutes to stay within free API limits
- **Bilingual Support**: Full Arabic and English interface with RTL support
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gold-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Egyptian Market Calculation Formulas

### 1. Base Metal Price

For standard karats, the API provides pre-calculated prices:
```
21K (87.5%): Most common in Egyptian market - uses gold21k price directly
24K (99.9%): Pure gold reference price
18K (75%): Uses gold18k price directly
```

For custom purities:
```
pricePerGram = price24k × (purity / 100)
```

### 2. Making Charges (المصنعية)

Applied per gram on TOTAL weight (not pure weight). Varies by product type:

| Product Type | EGP per gram |
|-------------|-------------|
| Bars/Ingots (سبائك) | 20-60 |
| Basic Jewelry (مشغولات بسيطة) | 50-70 |
| Complex Designs (تصاميم معقدة) | 80-120 |
| Designer Brands (ماركات مصممين) | 150-250+ |

```
makingCharges = weight × makingChargePerGram
```

### 3. Hallmark Fee (الدمغة)

Fixed by the Egyptian Stamp Authority at 8-11 EGP per gram:
```
hallmarkFee = weight × hallmarkFeePerGram
```

### 4. VAT (ضريبة القيمة المضافة)

14% VAT applied ONLY on making charges (not on metal value):
```
vat = makingCharges × 0.14
```

### 5. Total Jewelry Price

```
totalPrice = metalValue + makingCharges + hallmarkFee + vat
```

### 6. Gold Pound (الجنيه الذهب)

Popular investment unit in Egypt = 8 grams of 21K gold:
```
goldPoundValue = 8 × price21kPerGram + makingCharges (~250-300 EGP)
goldPoundEquivalent = goldWeight / 8  (for 21K gold)
```

### 7. Price Conversion (from international APIs)

When using APIs that return USD per troy ounce:
```
pricePerGram (EGP) = (pricePerTroyOunce (USD) / 31.1035) × USD/EGP rate

Note: 1 troy ounce = 31.1035 grams
```

## API Sources

The application fetches prices from multiple APIs (in order of preference):

1. **GoldPriceZ** - Free, generous limits (30-60 req/hour), native EGP with all karats
2. **GoldAPI.io** - 100 free requests/month, native EGP support (requires API key)
3. **Metals.live** - Free, no API key, real-time spot prices
4. **open.er-api.com / exchangerate-api.com** - Free exchange rate APIs

If all APIs fail, the application falls back to cached prices or approximate market values.

## Project Structure

```
gold-calculator/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles with Tailwind
│   │   ├── layout.tsx           # Root layout with metadata
│   │   └── page.tsx             # Main page component
│   ├── components/
│   │   ├── Calculator.tsx       # Main calculator component
│   │   ├── EgyptianPricingPanel.tsx  # Making charges, hallmark, VAT controls
│   │   ├── LanguageToggle.tsx   # Arabic/English switcher
│   │   ├── MetalInput.tsx       # Input component for gold/silver
│   │   ├── PriceDisplay.tsx     # Current prices by karat
│   │   └── ResultsDisplay.tsx   # Cost breakdown display
│   ├── hooks/
│   │   ├── useLanguage.ts       # Language/translation hook
│   │   └── usePrices.ts         # Price fetching hook
│   └── lib/
│       ├── calculations.ts      # Egyptian market calculation formulas
│       ├── constants.ts         # Purity options, making charge presets, translations
│       ├── priceService.ts      # Multi-API fetching with caching
│       └── types.ts             # TypeScript types
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **API Calls**: Native fetch with AbortSignal timeout
- **Caching**: localStorage with 15-minute TTL

## Important Notes

- **21K gold dominates the Egyptian market** - it's set as the default
- **Prices are indicative** and may differ from actual market prices due to local supply/demand
- **Making charges vary significantly** by seller and product type
- **The buy-sell spread** is typically 1-2% for raw gold in Egypt
- During economic volatility, Egyptian gold prices can be 500-600 EGP higher than international equivalents

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## References

- [Egyptian Gold Division (شعبة الذهب)](https://ta3weem.com/en/gold-prices/GOLD21K)
- [GoldPriceZ API](https://goldpricez.com/about/api)
- [GoldAPI.io](https://www.goldapi.io/)

## License

MIT
