'use client';

import { useState } from 'react';
import { SavingsGoal, JarVisualizerProps } from '@/types';
import { formatCurrency, calculateProgress } from '@/utils/formatters';
import { ActionButton } from './ActionButton';
import { ProgressCircle } from './ProgressCircle';
import { Target, Plus } from 'lucide-react';
import { cn } from '@/utils/cn';

export function JarVisualizer({ goal, onDeposit, variant = 'active' }: JarVisualizerProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
  const remaining = goal.targetAmount - goal.currentAmount;

  const handleDeposit = (amount: number) => {
    if (onDeposit) {
      setIsAnimating(true);
      onDeposit(amount);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const getJarStyle = () => {
    switch (goal.visualStyle) {
      case 'classic':
        return 'from-amber-400 to-amber-600';
      case 'modern':
        return 'from-blue-400 to-blue-600';
      case 'premium':
        return 'from-purple-400 to-purple-600';
      default:
        return 'from-accent to-accent';
    }
  };

  return (
    <div className={cn('card space-y-4', {
      'ring-2 ring-accent': variant === 'active',
      'opacity-75': variant === 'empty',
    })}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
            <Target className="w-5 h-5 text-accent" />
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

      {/* Jar Visual */}
      <div className="relative">
        <div className="w-full h-32 bg-surface border-2 border-border rounded-lg relative overflow-hidden">
          {/* Jar outline */}
          <div className="absolute inset-2 border-2 border-border rounded-lg" />

          {/* Fill animation */}
          <div
            className={cn(
              'absolute bottom-0 left-0 right-0 jar-fill rounded-b-lg transition-all duration-1000',
              getJarStyle(),
              {
                'animate-fill-progress': isAnimating,
              }
            )}
            style={{
              '--fill-percentage': `${Math.min(progress, 100)}%`,
              height: `${Math.min(progress, 100)}%`,
            } as React.CSSProperties}
          />

          {/* Progress text overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-primary drop-shadow-sm">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-sm text-secondary">Progress</p>
          <p className="font-semibold text-primary">{Math.round(progress)}%</p>
        </div>
        <div>
          <p className="text-sm text-secondary">Remaining</p>
          <p className="font-semibold text-primary">{formatCurrency(remaining)}</p>
        </div>
      </div>

      {/* Actions */}
      {onDeposit && (
        <div className="flex gap-2">
          <ActionButton
            onClick={() => handleDeposit(0.01)}
            className="flex-1"
            variant="secondary"
          >
            <Plus className="w-4 h-4 mr-1" />
            0.01 ETH
          </ActionButton>
          <ActionButton
            onClick={() => handleDeposit(0.05)}
            className="flex-1"
            variant="secondary"
          >
            <Plus className="w-4 h-4 mr-1" />
            0.05 ETH
          </ActionButton>
          <ActionButton
            onClick={() => handleDeposit(0.1)}
            className="flex-1"
          >
            <Plus className="w-4 h-4 mr-1" />
            0.1 ETH
          </ActionButton>
        </div>
      )}

      {/* Deadline */}
      {goal.deadline && (
        <div className="text-center">
          <p className="text-sm text-secondary">
            Deadline: {goal.deadline.toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
}

