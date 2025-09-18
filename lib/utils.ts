import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function calculateProgress(current: number, target: number): number {
  return Math.min((current / target) * 100, 100);
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function getJarIcon(visualStyle: string): string {
  const icons = {
    vacation: '✈️',
    emergency: '🚨',
    retirement: '🏖️',
    default: '💰',
  };
  return icons[visualStyle as keyof typeof icons] || icons.default;
}

export function getAchievementIcon(type: string): string {
  const icons = {
    streak: '🔥',
    milestone: '🎯',
    'goal-completion': '🏆',
  };
  return icons[type as keyof typeof icons] || '⭐';
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
