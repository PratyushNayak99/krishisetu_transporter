# Krushi-Setu

Krushi-Setu is a bilingual (Odia/English) agricultural marketplace and logistics platform that connects farmers with transporters and markets. The application provides two main modes: **Farmer Mode** for managing harvests and tracking payments, and **Transporter Mode** for managing pickup trips and earnings.

## Features

### Farmer Mode
- **Harvest Management**: Add and track harvest batches with crop type, quantity, quality, and harvest date
- **Batch Tracking**: Monitor batch status through the supply chain (listed → quality-check → in-transit → at-mandi → sold)
- **Market Prices**: View real-time market prices for different crops at various mandis
- **Payment Tracking**: Track payment status and history for sold batches
- **Voice Assistant**: Built-in voice assistant for accessibility
- **Bilingual Support**: Toggle between Odia and English languages
- **Offline Mode**: Works in low-connectivity areas

### Transporter Mode
- **Trip Management**: Start new trips with pickup locations and destinations
- **Manifest Building**: Scan QR codes to add farmer batches to trip manifest
- **Earnings Tracking**: View completed trips, pending payments, and weekly earnings
- **Real-time Status**: Track active trips with live status updates
- **QR Scanner**: Built-in QR code scanner for batch verification

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS v4** for styling
- **shadcn/ui** components built on Radix UI primitives
- **Lucide React** for icons
- **Framer Motion** for animations

## Project Structure

```
krishisetu_transporter/
├── src/
│   ├── App.tsx                    # Main app component (Farmer mode)
│   ├── TransporterApp.tsx         # Transporter mode app
│   ├── components/
│   │   ├── HomePage.tsx           # Farmer dashboard
│   │   ├── AddHarvestFlow.tsx     # Add new harvest form
│   │   ├── BatchTrackingPage.tsx  # Batch status tracking
│   │   ├── MarketPricesPage.tsx   # Market price listings
│   │   ├── PaymentsPage.tsx       # Payment history
│   │   ├── transporter/
│   │   │   ├── TransporterHomePage.tsx  # Transporter dashboard
│   │   │   ├── StartTripFlow.tsx        # Create new trip
│   │   │   ├── ActiveTripPage.tsx       # Active trip management
│   │   │   ├── QRScannerPage.tsx        # QR scanning interface
│   │   │   ├── TripCompletionFlow.tsx   # Complete trip and earnings
│   │   │   └── EarningsPage.tsx         # Earnings history
│   │   └── ui/                    # shadcn/ui component library
│   └── imports/                   # Figma-imported assets
├── index.html
├── package.json
├── postcss.config.js
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app runs in a mobile-sized container (393x852px) to simulate the mobile experience.

### Build

```bash
npm run build
```

## App Modes

The application defaults to **Transporter Mode**. To switch between modes, modify the `appMode` state in `src/App.tsx`:

```tsx
const [appMode, setAppMode] = useState<"farmer" | "transporter">("transporter");
```

## Demo Data

The app includes demo data for:
- **Batches**: Sample harvest batches (rice, millet) with various statuses
- **Payments**: Sample payment records
- **Market Prices**: Sample prices for rice, millet, and corn at Bhubaneswar Mandi
- **Completed Trips**: Sample transporter trip history

## Key Components

### Farmer Components
| Component | Description |
|-----------|-------------|
| `HomePage` | Dashboard with quick actions, recent batches, payments, and market prices |
| `AddHarvestFlow` | Multi-step form to add new harvest batches |
| `BatchTrackingPage` | Detailed view of batch status and journey |
| `MarketPricesPage` | List of current market prices by crop |
| `PaymentsPage` | Payment history and status |

### Transporter Components
| Component | Description |
|-----------|-------------|
| `TransporterHomePage` | Dashboard with trip management and earnings summary |
| `StartTripFlow` | Create new trip with route details |
| `ActiveTripPage` | Manage active trip, scan QR codes, view manifest |
| `RealCameraQRScanner` | Camera-based QR scanner for batch verification |
| `TripCompletionFlow` | Confirm trip completion and calculate earnings |
| `EarningsPage` | View trip history and payment status |

## UI Components

The app uses a comprehensive set of shadcn/ui components including:
- Forms (input, select, checkbox, radio-group, form validation)
- Navigation (breadcrumb, tabs, menubar, sidebar)
- Overlays (dialog, sheet, drawer, popover, dropdown-menu)
- Data display (table, card, badge, progress, chart)
- Feedback (alert, sonner toast, skeleton)

## Localization

All user-facing text is localized using translation objects. Current supported languages:
- **English** (default)
- **Odia** (ଓଡ଼ିଆ)

Example translation structure:
```tsx
const translations = {
  odia: {
    welcome: "ସ୍ୱାଗତ",
    dashboard: "ଡ୍ୟାସବୋର୍ଡ",
  },
  english: {
    welcome: "Welcome",
    dashboard: "Dashboard",
  }
};
```

## License

MIT
