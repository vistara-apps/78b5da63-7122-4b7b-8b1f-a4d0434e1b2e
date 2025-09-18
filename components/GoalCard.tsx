'use client';

import { SavingsGoal, GoalCardProps } from '@/types';
import { formatCurrency, calculateProgress, formatDate } from '@/utils/formatters';
import { ProgressCircle } from './ProgressCircle';
import { Trophy, Calendar, Target } from 'lucide-react';
import { cn } from '@/utils/cn';

export function GoalCard({ goal, onSelect, variant = 'active' }: GoalCardProps) {
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);

  const handleClick = () => {
    if (onSelect) {
      onSelect(goal.goalId);
    }
  };

  return (
    <div
      className={cn(
        'card cursor-pointer hover:shadow-lg transition-shadow duration-200',
        {
          'ring-2 ring-accent': variant === 'active',
          'ring-2 ring-green-500': variant === 'completed',
        }
      )}
      onClick={handleClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center',
            {
              'bg-accent/10': variant === 'active',
              'bg-green-100': variant === 'completed',
            }
          )}>
            {variant === 'completed' ? (
              <Trophy className="w-5 h-5 text-green-600" />
            ) : (
              <Target className="w-5 h-5 text-accent" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-primary">{goal.name}</h3>
            <p className="text-sm text-secondary">
              {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
            </p>
          </div>
        </div>
        <ProgressCircle progress={progress} size={40} />
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1 text-secondary">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(goal.creationDate)}</span>
        </div>
        <div className={cn(
          'px-2 py-1 rounded-full text-xs font-medium',
          {
            'bg-accent/10 text-accent': variant === 'active',
            'bg-green-100 text-green-700': variant === 'completed',
          }
        )}>
          {variant === 'completed' ? 'Completed' : 'Active'}
        </div>
      </div>

      {goal.description && (
        <p className="text-sm text-secondary mt-2">{goal.description}</p>
      )}
    </div>
  );
}

