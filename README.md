# Jarvis - Savings Goals App

A virtual savings jar app for young builders to visually track and automate progress towards their financial goals, built as a Base Mini App.

## Features

### Core Features
- **Interactive Savings Jars**: Create virtual jars for specific savings goals with visual progress tracking
- **Gamified Savings Challenges**: Streaks, badges, and achievements for consistent saving
- **Rule-Based Auto-Deposits**: Automated savings rules based on wallet transactions

### Technical Features
- **Base Mini App**: Native integration with Farcaster client
- **Wallet Integration**: Connect Base wallets for seamless transactions
- **Visual Progress Tracking**: Animated jar filling with progress indicators
- **Achievement System**: Unlock badges and rewards for saving milestones
- **Streak Tracking**: Daily/weekly deposit streaks with gamification

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Wallet Integration**: Coinbase OnchainKit
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file with:
   ```env
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── components/            # Reusable React components
│   ├── ActionButton.tsx   # Primary/secondary action buttons
│   ├── AchievementBadge.tsx # Achievement display component
│   ├── CreateGoalModal.tsx # Modal for creating new goals
│   ├── DepositModal.tsx   # Modal for making deposits
│   ├── GoalCard.tsx       # Goal display card component
│   ├── JarVisualizer.tsx  # Main jar visualization component
│   ├── ProgressCircle.tsx # Circular progress indicator
│   ├── SavingsDashboard.tsx # Main dashboard component
│   ├── SavingsSummary.tsx # Summary statistics component
│   ├── StreakIndicator.tsx # Streak tracking component
│   └── WalletConnect.tsx  # Wallet connection component
├── lib/                   # Utility libraries
├── types/                 # TypeScript type definitions
│   └── index.ts          # All type definitions
└── utils/                 # Utility functions
    ├── cn.ts             # Class name utility
    └── formatters.ts    # Formatting and calculation utilities
```

## Design System

### Colors
- **Background**: `hsl(220 15% 95%)`
- **Accent**: `hsl(180 75% 50%)`
- **Primary**: `hsl(240 75% 50%)`
- **Surface**: `hsl(0 0% 100%)`

### Typography
- **Body**: `text-base leading-6`
- **Display**: `text-4xl font-bold`
- **Heading**: `text-lg font-semibold`

### Components
- **JarVisualizer**: Interactive savings jar with progress animation
- **GoalCard**: Display card for savings goals
- **AchievementBadge**: Badge component for achievements
- **ActionButton**: Primary and secondary action buttons
- **ProgressCircle**: Circular progress indicator

## API Integration

### Base Wallet API
- Transaction history reading for auto-deposits
- Wallet connection and balance checking
- Secure transaction processing

### Farcaster Integration
- User identity verification
- Social features and sharing
- Frame interactions for mini app functionality

## Business Model

**Freemium with Micro-transactions**
- Free basic features
- Optional cosmetic upgrades ($0.50 - $2.00)
- Advanced challenge packs
- Tokenized rewards for saving streaks

## Deployment

This app is designed to be deployed as a Base Mini App within the Farcaster ecosystem.

### Build for Production
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

