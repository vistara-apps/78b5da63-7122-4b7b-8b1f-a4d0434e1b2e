'use client';

import { Transaction } from '@/types';
import { calculateStreak, getStreakEmoji } from '@/utils/formatters';
import { Flame } from 'lucide-react';

interface StreakIndicatorProps {
  transactions: Transaction[];
  goalId?: string;
}

export function StreakIndicator({ transactions, goalId }: StreakIndicatorProps) {
  const currentStreak = calculateStreak(transactions, goalId);
  const emoji = getStreakEmoji(currentStreak);

  if (currentStreak === 0) {
    return (
      <div className="card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <Flame className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <p className="text-sm text-secondary">No active streak</p>
            <p className="text-xs text-secondary">Make a deposit to start your streak!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
            <span className="text-xl">{emoji}</span>
          </div>
          <div>
            <p className="font-semibold text-primary">{currentStreak} Day Streak!</p>
            <p className="text-sm text-secondary">Keep it up! 🔥</p>
          </div>
        </div>
        <div className="streak-indicator">
          <Flame className="w-4 h-4" />
          <span>{currentStreak}</span>
        </div>
      </div>
    </div>
  );
}

