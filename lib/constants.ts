export const ACHIEVEMENT_TYPES = {
  FIRST_GOAL: {
    name: 'Goal Setter',
    description: 'Created your first savings goal',
    icon: '🎯',
  },
  FIRST_DEPOSIT: {
    name: 'First Drop',
    description: 'Made your first deposit',
    icon: '💧',
  },
  STREAK_5: {
    name: '5-Day Streak',
    description: 'Saved for 5 consecutive days',
    icon: '🔥',
  },
  STREAK_30: {
    name: 'Monthly Master',
    description: 'Saved for 30 consecutive days',
    icon: '🏆',
  },
  GOAL_50: {
    name: 'Halfway Hero',
    description: 'Reached 50% of a savings goal',
    icon: '⭐',
  },
  GOAL_COMPLETE: {
    name: 'Goal Crusher',
    description: 'Completed a savings goal',
    icon: '🎉',
  },
} as const;

export const JAR_STYLES = {
  default: {
    gradient: 'from-blue-400 to-blue-600',
    accent: 'text-blue-600',
    icon: '💰',
  },
  vacation: {
    gradient: 'from-orange-400 to-pink-500',
    accent: 'text-orange-600',
    icon: '✈️',
  },
  emergency: {
    gradient: 'from-red-400 to-red-600',
    accent: 'text-red-600',
    icon: '🚨',
  },
  retirement: {
    gradient: 'from-green-400 to-green-600',
    accent: 'text-green-600',
    icon: '🏖️',
  },
} as const;

export const ANIMATION_DURATIONS = {
  fast: 150,
  base: 200,
  slow: 300,
} as const;
