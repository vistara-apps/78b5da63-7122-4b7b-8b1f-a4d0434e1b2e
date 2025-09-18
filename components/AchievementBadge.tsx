'use client';

import { motion } from 'framer-motion';
import { Achievement } from '@/lib/types';
import { getAchievementIcon } from '@/lib/utils';

interface AchievementBadgeProps {
  achievement: Achievement;
  isNew?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AchievementBadge({ 
  achievement, 
  isNew = false, 
  size = 'md' 
}: AchievementBadgeProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-lg',
    md: 'w-16 h-16 text-xl',
    lg: 'w-20 h-20 text-2xl',
  };

  return (
    <motion.div
      className="relative"
      initial={isNew ? { scale: 0, rotate: -180 } : { scale: 1 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        duration: 0.6 
      }}
    >
      <div className={`
        ${sizeClasses[size]} 
        bg-gradient-to-br from-yellow-400 to-orange-500 
        rounded-full 
        flex items-center justify-center 
        shadow-lg 
        border-2 border-yellow-300
        ${isNew ? 'animate-bounce-gentle' : ''}
      `}>
        <span className="text-white drop-shadow-sm">
          {getAchievementIcon(achievement.type)}
        </span>
      </div>
      
      {isNew && (
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-white text-xs font-bold">!</span>
        </motion.div>
      )}
      
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
          <div className="font-semibold">{achievement.name}</div>
          <div className="text-gray-300">{achievement.description}</div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      </div>
    </motion.div>
  );
}
