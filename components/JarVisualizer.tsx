'use client';

import { motion } from 'framer-motion';
import { calculateProgress } from '@/lib/utils';
import { JAR_STYLES } from '@/lib/constants';
import { SavingsGoal, JarVariant } from '@/lib/types';

interface JarVisualizerProps {
  goal: SavingsGoal;
  variant?: JarVariant;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function JarVisualizer({ 
  goal, 
  variant = 'active', 
  size = 'md',
  onClick 
}: JarVisualizerProps) {
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
  const style = JAR_STYLES[goal.visualStyle] || JAR_STYLES.default;
  
  const sizeClasses = {
    sm: 'w-20 h-24',
    md: 'w-32 h-40',
    lg: 'w-40 h-48',
  };

  const coinCount = Math.min(Math.floor(progress / 20), 5);
  const coins = Array.from({ length: coinCount }, (_, i) => i);

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} mx-auto cursor-pointer`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Jar Container */}
      <div className="relative w-full h-full">
        {/* Jar Body */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg border-2 border-blue-300 jar-glow">
          {/* Jar Lid */}
          <div className="absolute -top-1 inset-x-0 h-4 bg-gradient-to-b from-gray-300 to-gray-400 rounded-t-lg border border-gray-400"></div>
          
          {/* Progress Fill */}
          <motion.div
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${style.gradient} rounded-b-lg`}
            initial={{ height: 0 }}
            animate={{ height: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          
          {/* Floating Coins */}
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            {coins.map((_, index) => (
              <motion.div
                key={index}
                className="absolute text-yellow-400 text-lg"
                style={{
                  left: `${20 + (index * 15)}%`,
                  bottom: `${10 + (index * 8)}%`,
                }}
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2 + (index * 0.5),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                💰
              </motion.div>
            ))}
          </div>
          
          {/* Goal Icon */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
              <span className="text-lg">{style.icon}</span>
            </div>
          </div>
          
          {/* Goal Label */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-full px-2">
            <div className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded text-center truncate">
              {goal.name}
            </div>
          </div>
        </div>
        
        {/* Progress Indicator */}
        {variant === 'active' && (
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-center">
            <div className={`text-sm font-semibold ${style.accent}`}>
              {progress.toFixed(0)}%
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
