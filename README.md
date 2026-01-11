# Primum Tempus

A multi-chain ritual economy platform built on Web3 infrastructure, enabling users to participate in ceremonial commitments across eleven blockchain networks.

## Overview

Primum Tempus is a decentralized application that facilitates a three-day ritual commitment system. Participants sign daily commitments, complete rituals, and earn rewards through NFT minting and token economics. The platform supports multiple blockchain networks and includes features such as achievement tracking, referral programs, and treasury management.

## Features

- **Multi-Chain Support**: Operates across eleven blockchain networks
- **Ritual System**: Three-day commitment ritual with daily signature requirements
- **NFT Minting**: Earn NFTs upon ritual completion
- **Token Economics**: Burn NFTs to claim $RITUAL rewards
- **Achievement System**: Track milestones and unlock badges
- **Referral Program**: Earn rewards for bringing new participants
- **Treasury Management**: Transparent on-chain treasury tracking
- **Internationalization**: Support for English, Spanish, German, French, and Portuguese

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library
- **Animation**: Framer Motion
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router v6
- **Charts**: Recharts

## Prerequisites

- Node.js 18+ (recommended: use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- npm or compatible package manager
- Web3 wallet (MetaMask, WalletConnect, etc.)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sacred-ritual
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build production bundle
- `npm run build:dev` - Build development bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code analysis

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── lib/            # Utility functions and configurations
├── pages/          # Page components
└── main.tsx        # Application entry point
```

## Development

### Code Style

The project follows TypeScript best practices and uses ESLint for code quality. Ensure all code passes linting before committing.

### Design System

The application follows a custom design system emphasizing:
- Minimal, premium aesthetics
- Editorial layout hierarchy
- Warm, neutral color palette
- Cinematic motion design

## Deployment

Build the production bundle:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for deployment to any static hosting service.

## License

Proprietary - All rights reserved

## Support

For technical inquiries or support, please contact the development team.
