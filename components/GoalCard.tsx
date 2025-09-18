'use client';

import { motion } from 'framer-motion';
import { formatCurrency, calculateProgress } from '@/lib/utils';
import { JAR_STYLES } from '@/lib/constants';
import { SavingsGoal, GoalCardVariant } from '@/lib/types';
import { JarVisualizer } from './JarVisualizer';
import { ProgressCircle } from './ProgressCircle';

interface GoalCardProps {
  goal: SavingsGoal;
  variant?: GoalCardVariant;
  onAddFunds?: (goalId: string) => void;
  onEdit?: (goalId: string) => void;
}

export function GoalCard({ 
  goal, 
  variant = 'active',
  onAddFunds,
  onEdit 
}: GoalCardProps) {
  const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
  const style = JAR_STYLES[goal.visualStyle] || JAR_STYLES.default;
  const isCompleted = variant === 'completed' || progress >= 100;

  return (
    <motion.div
      className="card hover:shadow-lg transition-all duration-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start space-x-4">
        {/* Jar Visualization */}
        <div className="flex-shrink-0">
          <JarVisualizer 
            goal={goal} 
            size="sm" 
            onClick={() => onEdit?.(goal.goalId)}
          />
        </div>
        
        {/* Goal Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {goal.name}
            </h3>
            {isCompleted && (
              <span className="text-2xl">🎉</span>
            )}
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Progress</span>
              <span className={`font-semibold ${style.accent}`}>
                {progress.toFixed(0)}%
              </span>
            </div>
            
            <ProgressCircle 
              progress={progress}
              size="sm"
              color={style.gradient}
            />
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <div>{formatCurrency(goal.currentAmount)}</div>
                <div className="text-xs">of {formatCurrency(goal.targetAmount)}</div>
              </div>
              
              {!isCompleted && onAddFunds && (
                <button
                  onClick={() => onAddFunds(goal.goalId)}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Add Funds
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {isCompleted && (
        <motion.div
          className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-2">
            <span className="text-green-600 text-lg">🎯</span>
            <span className="text-green-800 font-medium">Goal Achieved!</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
