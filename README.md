# VeoCommerce AI - Base Mini App

AI-powered product video automation for e-commerce, socially distributed on Farcaster.

## Features

- 🎥 **AI Video Generation**: Transform product photos into professional model videos using Google Veo 3.1
- 🔗 **Farcaster Integration**: Share dynamic product videos directly in Farcaster Frames
- 💰 **Creator Commissions**: Enable creators to earn on sales driven through their shared Frames
- 🎯 **Token-Gated Content**: Offer exclusive access based on NFT holdings
- 📊 **Analytics Dashboard**: Track video performance and engagement metrics
- ⚡ **One-Click Campaigns**: Generate entire video lookbooks from collection URLs

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet**: OnchainKit (Coinbase)
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with BASE theme
- **AI**: Google Veo 3.1 for video generation

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Add your API keys to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # React components
│   ├── Providers.tsx   # OnchainKit & React Query providers
│   ├── ConnectWallet.tsx
│   ├── VideoGenerationFlow.tsx
│   ├── StatsCard.tsx
│   └── FeatureCard.tsx
├── layout.tsx          # Root layout
├── page.tsx            # Home page
└── globals.css         # Global styles with BASE theme

public/
└── .well-known/
    └── farcaster.json  # Farcaster manifest
```

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Coinbase Developer Platform API key
- `NEXT_PUBLIC_BASE_RPC_URL`: Base mainnet RPC endpoint
- `FIRECRAWL_API_KEY`: For web scraping e-commerce sites
- `GOOGLE_CLOUD_API_KEY`: For Veo AI video generation
- `GOOGLE_DRIVE_API_KEY`: For video storage

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Ensure all environment variables are set in your deployment platform.

## License

MIT
