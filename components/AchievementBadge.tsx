'use client';

import { Achievement, AchievementBadgeProps } from '@/types';
import { getAchievementRarityColor } from '@/utils/formatters';
import { Trophy, Flame, Star, Crown } from 'lucide-react';
import { cn } from '@/utils/cn';

export function AchievementBadge({ achievement, size = 'md' }: AchievementBadgeProps) {
  const getIcon = () => {
    switch (achievement.type) {
      case 'streak':
        return <Flame className="w-6 h-6" />;
      case 'milestone':
        return <Star className="w-6 h-6" />;
      case 'special':
        return <Crown className="w-6 h-6" />;
      default:
        return <Trophy className="w-6 h-6" />;
    }
  };

  const getRarityStyles = () => {
    switch (achievement.rarity) {
      case 'common':
        return 'border-gray-300 bg-gray-50';
      case 'rare':
        return 'border-blue-300 bg-blue-50';
      case 'epic':
        return 'border-purple-300 bg-purple-50';
      case 'legendary':
        return 'border-yellow-300 bg-yellow-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div
        className={cn(
          'achievement-badge rounded-full flex items-center justify-center border-2',
          getRarityStyles(),
          sizeClasses[size]
        )}
      >
        <div className={cn(
          getAchievementRarityColor(achievement.rarity)
        )}>
          {getIcon()}
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-medium text-primary leading-tight">
          {achievement.name}
        </p>
        <p className="text-xs text-secondary">
          {achievement.dateEarned.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

