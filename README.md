# Jarvis - Virtual Savings Jar Base Mini App

A virtual savings jar app for young builders to visually track and automate progress towards their financial goals.

## Features

### 🏺 Interactive Savings Jars
- Visual jar representations that fill up as you save
- Different jar styles for different goal types (vacation, emergency, retirement)
- Animated progress indicators with floating coins

### 🎮 Gamified Savings Challenges
- Achievement system with badges and milestones
- Streak tracking for consistent saving behavior
- Visual rewards and celebrations for goal completion

### ⚡ Rule-Based Auto-Deposits
- Round-up spare change from transactions
- Percentage-based automatic savings
- Fixed weekly deposit rules

### 📱 Mobile-First Design
- Optimized for Base App integration
- Smooth animations and transitions
- Intuitive touch interactions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via MiniKit
- **Wallet**: OnchainKit for wallet connectivity
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   # Add your OnchainKit API key
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base App**:
   Navigate to `http://localhost:3000` in your Base App or compatible Farcaster client.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit and OnchainKit setup
│   └── globals.css        # Global styles and animations
├── components/            # Reusable UI components
│   ├── JarVisualizer.tsx  # Interactive savings jar component
│   ├── GoalCard.tsx       # Savings goal display card
│   ├── AchievementBadge.tsx # Achievement display
│   ├── ActionButton.tsx   # Styled button component
│   ├── ProgressCircle.tsx # Circular progress indicator
│   └── SavingRuleConfig.tsx # Auto-save rule configuration
├── lib/                   # Utilities and types
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # App constants and configurations
└── public/               # Static assets
```

## Key Components

### JarVisualizer
The core visual component that displays savings progress as a filling jar with animated coins and progress indicators.

### GoalCard
Displays individual savings goals with progress tracking, quick actions, and completion status.

### AchievementBadge
Shows earned achievements with animations and tooltips for motivation.

### SavingRuleConfig
Modal interface for setting up automated savings rules.

## Base Mini App Integration

This app is built specifically for the Base ecosystem:

- **MiniKit Integration**: Uses MiniKitProvider for Base App compatibility
- **OnchainKit Components**: Leverages Coinbase's OnchainKit for wallet interactions
- **Base Network**: Configured for Base blockchain transactions
- **Frame Actions**: Supports in-frame interactions for seamless UX

## Design System

The app uses a custom design system with:

- **Colors**: Base-themed color palette with accent colors
- **Typography**: Clean, readable font hierarchy
- **Spacing**: Consistent spacing scale (8px, 12px, 20px)
- **Animations**: Smooth, purposeful animations using cubic-bezier easing
- **Components**: Modular, reusable component library

## Development

### Adding New Features

1. Define types in `lib/types.ts`
2. Create components in `components/`
3. Add business logic to `app/page.tsx`
4. Update constants in `lib/constants.ts`

### Styling Guidelines

- Use Tailwind CSS classes
- Follow mobile-first responsive design
- Implement smooth transitions (200ms duration)
- Use the custom color palette defined in `tailwind.config.js`

### Testing

The app includes error boundaries and loading states for robust user experience:

- `app/error.tsx` - Global error boundary
- `app/loading.tsx` - Loading state component
- Component-level error handling

## Deployment

This app is designed to be deployed as a Base Mini App:

1. Build the application: `npm run build`
2. Deploy to your preferred hosting platform
3. Configure the manifest for Base App discovery
4. Submit for review in the Base App ecosystem

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
