// Data Models for Jarvis Savings App

export interface User {
  userId: string;
  walletAddress: string;
  savingsGoals: string[]; // Array of goal IDs
  achievements: string[]; // Array of achievement IDs
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingsGoal {
  goalId: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  visualStyle: 'classic' | 'modern' | 'premium';
  creationDate: Date;
  status: 'active' | 'completed' | 'paused';
  description?: string;
  deadline?: Date;
}

export interface Transaction {
  transactionId: string;
  userId: string;
  amount: number;
  timestamp: Date;
  type: 'deposit' | 'withdrawal' | 'auto_deposit';
  relatedGoalId?: string;
  description?: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface Achievement {
  achievementId: string;
  userId: string;
  name: string;
  description: string;
  dateEarned: Date;
  type: 'streak' | 'milestone' | 'special';
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface SavingsRule {
  ruleId: string;
  userId: string;
  type: 'round_up' | 'percentage' | 'fixed_amount';
  amount?: number; // For fixed amount rules
  percentage?: number; // For percentage rules
  isActive: boolean;
  createdAt: Date;
  lastTriggered?: Date;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastDepositDate?: Date;
  streakStartDate?: Date;
}

// Component Props Types
export interface JarVisualizerProps {
  goal: SavingsGoal;
  onDeposit?: (amount: number) => void;
  variant?: 'active' | 'empty' | 'filled';
}

export interface GoalCardProps {
  goal: SavingsGoal;
  onSelect?: (goalId: string) => void;
  variant?: 'active' | 'completed';
}

export interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'sm' | 'md' | 'lg';
}

export interface ActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
}

export interface ProgressCircleProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
}

// API Response Types
export interface BaseWalletTransaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  blockNumber: number;
}

export interface WalletConnectionState {
  isConnected: boolean;
  address?: string;
  chainId?: number;
  balance?: string;
}

// Frame Action Types (for Base Mini App)
export interface FrameAction {
  type: 'add_funds' | 'create_goal' | 'view_summary';
  data?: any;
}

export interface FrameState {
  currentGoalId?: string;
  lastAction?: FrameAction;
  userId?: string;
}

// Notification Types
export interface NotificationData {
  id: string;
  type: 'milestone' | 'streak' | 'achievement' | 'auto_deposit';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: any;
}

