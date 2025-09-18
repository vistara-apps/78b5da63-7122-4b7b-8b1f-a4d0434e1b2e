export interface User {
  userId: string;
  walletAddress: string;
  savingsGoals: SavingsGoal[];
  achievements: Achievement[];
}

export interface SavingsGoal {
  goalId: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  visualStyle: 'default' | 'vacation' | 'emergency' | 'retirement';
  creationDate: Date;
  status: 'active' | 'completed' | 'paused';
}

export interface Transaction {
  transactionId: string;
  userId: string;
  amount: number;
  timestamp: Date;
  type: 'deposit' | 'withdrawal' | 'auto-deposit';
  relatedGoalId: string;
}

export interface Achievement {
  achievementId: string;
  userId: string;
  name: string;
  dateEarned: Date;
  type: 'streak' | 'milestone' | 'goal-completion';
  description: string;
  icon: string;
}

export interface SavingRule {
  ruleId: string;
  userId: string;
  type: 'round-up' | 'percentage' | 'fixed-amount';
  amount: number;
  targetGoalId: string;
  isActive: boolean;
}

export type JarVariant = 'active' | 'empty' | 'filled';
export type GoalCardVariant = 'active' | 'completed';
export type ActionButtonVariant = 'primary' | 'secondary';
