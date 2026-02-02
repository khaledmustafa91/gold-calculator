# Egyptian Gold & Silver Price Calculator

A single-page web application built with Next.js that calculates the total value of gold and silver in Egyptian Pounds (EGP). This is a frontend-only application with no backend requirements.

## Features

- **Real-time Metal Prices**: Fetches current gold and silver prices from free APIs
- **Multi-Purity Support**:
  - Gold: 24K, 22K, 21K, 18K, 14K, or custom percentage
  - Silver: 999 Fine, 970, 925 Sterling, 900 Coin, 800, or custom percentage
- **Currency Conversion**: Automatically converts USD prices to Egyptian Pounds (EGP)
- **Smart Caching**: Caches prices for 1 hour to avoid excessive API calls
- **Bilingual Support**: Arabic and English interface with RTL support
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Error Handling**: Graceful fallbacks when APIs are unavailable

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

## Calculation Formulas

### 1. Pure Metal Weight

Calculates the actual pure metal content based on weight and purity.

```
pureWeight = totalWeight × (purity / 100)
```

**For Gold (Karat-based):**
```
purity% = (karat / 24) × 100

Examples:
- 24K = (24/24) × 100 = 100% (99.9% in practice)
- 21K = (21/24) × 100 = 87.5%
- 18K = (18/24) × 100 = 75%
```

**For Silver (Millesimal Fineness):**
```
purity% = fineness / 10

Examples:
- 999 Fine = 999/10 = 99.9%
- 925 Sterling = 925/10 = 92.5%
- 900 Coin = 900/10 = 90%
```

### 2. Metal Value Calculation

```
value = pureWeight × pricePerGram
```

Where `pricePerGram` is the current market price for pure metal in EGP.

### 3. Price Conversion

APIs typically return prices in USD per troy ounce:

```
pricePerGram (EGP) = (pricePerTroyOunce (USD) / 31.1035) × USD/EGP exchange rate

Note: 1 troy ounce = 31.1035 grams
```

### 4. Total Value

```
totalValue = goldValue + silverValue
```

## API Sources

The application fetches prices from the following free APIs (in order of preference):

1. **metals.live** - Free spot prices, no API key required
2. **exchangerate.host / open.er-api.com** - Free exchange rate APIs

If all APIs fail, the application falls back to cached prices or approximate market values.

## Project Structure

```
gold-calculator/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles with Tailwind
│   │   ├── layout.tsx       # Root layout with metadata
│   │   └── page.tsx         # Main page component
│   ├── components/
│   │   ├── Calculator.tsx   # Main calculator component
│   │   ├── LanguageToggle.tsx
│   │   ├── MetalInput.tsx   # Input component for gold/silver
│   │   ├── PriceDisplay.tsx # Current prices display
│   │   └── ResultsDisplay.tsx
│   ├── hooks/
│   │   ├── useLanguage.ts   # Language/translation hook
│   │   └── usePrices.ts     # Price fetching hook
│   └── lib/
│       ├── calculations.ts  # Calculation formulas
│       ├── constants.ts     # Purity options, translations
│       ├── priceService.ts  # API fetching with caching
│       └── types.ts         # TypeScript types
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
- **Caching**: localStorage for price caching

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Prices are indicative and may differ from actual market prices
- The application uses free API tiers which may have rate limits
- Cached prices are used when fresh data cannot be fetched
- Exchange rates are updated when metal prices are refreshed

## License

MIT
