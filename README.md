# RefGuard - Academic Citation Validator on X Layer

Keep your academic citations alive and trusted, forever.

## Overview

RefGuard is a comprehensive citation management platform built on X Layer (OKX L2) that helps researchers validate, monitor, and recover academic citations before and after publication to prevent link rot and preserve research integrity.

## Features

### 1. Pre-Publication Link Validator
- Upload manuscripts (.docx, .pdf, or paste text)
- Automatic extraction of DOIs, URLs, and citations
- Instant validation against DOI.org, Crossref API, and HTTP availability
- Comprehensive reports with recommendations

### 2. Citation Health Dashboard
- Monitor published papers continuously
- Weekly automated citation health checks
- Email and in-app alerts for broken links
- Export citation integrity reports

### 3. Smart Citation Resolver
- Search papers using partial metadata
- Federated search across Crossref, OpenAlex, and PubMed
- Find free access options via Unpaywall API
- Confidence scoring for search results

### 4. Wayback Archive Auto-Recovery (Coming Soon)
- Automatic recovery of dead links via Internet Archive
- Institutional repository search via BASE API
- Snapshot reliability scoring

### 5. Bulk Citation Export & Fixer (Coming Soon)
- Generate corrected .bib, .ris, .enw files
- Integration with Zotero and Mendeley
- Diff view for citation changes

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 19
- **Blockchain**: X Layer (Chain ID: 196) via Wagmi v2 and Viem
- **Styling**: Tailwind CSS (standard classes only)
- **Wallet**: RainbowKit for wallet connection
- **Icons**: Heroicons

## X Layer Integration

RefGuard is built on X Layer, OKX's Layer 2 solution:

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **Performance**: 5,000 TPS capability
- **Gas Fees**: Negligible compared to Ethereum mainnet

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Web3 wallet (MetaMask, OKX Wallet, etc.)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Setup

The app is pre-configured for X Layer mainnet. No additional environment variables required for basic functionality.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Homepage
│   ├── validate/           # Pre-publication validator
│   ├── monitor/            # Citation monitoring dashboard
│   ├── resolve/            # Smart citation resolver
│   └── dashboard/          # User dashboard
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── CitationCard.tsx    # Citation display component
│   ├── HealthScoreBadge.tsx
│   ├── UploadZone.tsx
│   └── MonitoredPaperCard.tsx
├── lib/
│   ├── wagmi.ts            # X Layer chain configuration
│   ├── types.ts            # TypeScript interfaces
│   └── mock-data.ts        # Demo data
└── public/
```

## API Integration (Planned)

RefGuard will integrate with:

- **Crossref API**: DOI resolution and metadata search
- **Unpaywall API**: Open access PDF discovery
- **Internet Archive Wayback Machine**: Archived content recovery
- **OpenAlex API**: Broader academic search
- **BASE API**: Institutional repository search

## Pricing

- **Free**: 10 citation checks/month
- **Pro ($9/mo)**: Unlimited scans + monitoring + alerts
- **Institution ($49/mo)**: Team dashboard + API access + dedicated support

## Contributing

This is a demo application. For production deployment, implement:

1. Backend API for citation processing
2. Database for user data and scan results
3. Integration with external APIs (Crossref, Unpaywall, etc.)
4. Authentication system
5. Payment processing for subscriptions

## License

MIT License - See LICENSE file for details

## Support

For questions or issues, please open an issue on GitHub or contact support.

---

Built with ❤️ on X Layer (OKX L2)
