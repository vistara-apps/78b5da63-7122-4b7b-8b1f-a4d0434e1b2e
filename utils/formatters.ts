// Utility functions for formatting and calculations

export const formatCurrency = (amount: number, currency = 'ETH'): string => {
  if (amount >= 1) {
    return `${amount.toFixed(4)} ${currency}`;
  } else if (amount >= 0.001) {
    return `${amount.toFixed(6)} ${currency}`;
  } else {
    return `${amount.toFixed(8)} ${currency}`;
  }
};

export const formatPercentage = (value: number): string => {
  return `${Math.round(value)}%`;
};

export const calculateProgress = (current: number, target: number): number => {
  if (target === 0) return 0;
  return Math.min((current / target) * 100, 100);
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDateTime = (date: Date): string => {
  return `${formatDate(date)} at ${formatTime(date)}`;
};

export const calculateDaysUntilDeadline = (deadline: Date): number => {
  const today = new Date();
  const diffTime = deadline.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const generateGoalId = (): string => {
  return `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateTransactionId = (): string => {
  return `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateAchievementId = (): string => {
  return `ach_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateStreak = (transactions: any[], goalId?: string): number => {
  if (!transactions.length) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let currentDate = new Date(today);

  // Filter transactions for the specific goal if provided
  const relevantTransactions = goalId
    ? transactions.filter(t => t.relatedGoalId === goalId && t.type === 'deposit')
    : transactions.filter(t => t.type === 'deposit');

  // Sort by date descending
  const sortedTransactions = relevantTransactions
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  for (let i = 0; i < 30; i++) { // Check last 30 days
    const checkDate = new Date(currentDate);
    checkDate.setDate(checkDate.getDate() - i);

    const hasTransactionOnDate = sortedTransactions.some(t => {
      const transactionDate = new Date(t.timestamp);
      transactionDate.setHours(0, 0, 0, 0);
      return transactionDate.getTime() === checkDate.getTime();
    });

    if (hasTransactionOnDate) {
      streak++;
    } else if (i === 0) {
      // If no transaction today, streak is 0
      break;
    } else {
      // Gap in streak
      break;
    }
  }

  return streak;
};

export const getStreakEmoji = (streak: number): string => {
  if (streak === 0) return '🌱';
  if (streak < 3) return '🔥';
  if (streak < 7) return '🚀';
  if (streak < 14) return '⭐';
  if (streak < 30) return '👑';
  return '🌟';
};

export const getAchievementRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'common': return 'text-gray-600';
    case 'rare': return 'text-blue-600';
    case 'epic': return 'text-purple-600';
    case 'legendary': return 'text-yellow-600';
    default: return 'text-gray-600';
  }
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

