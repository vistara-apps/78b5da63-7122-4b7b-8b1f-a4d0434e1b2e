'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMiniKit } from '@coinbase/minikit';
import { Plus, Settings, Trophy, Target } from 'lucide-react';

import { SavingsGoal, Achievement, SavingRule, Transaction } from '@/lib/types';
import { generateId, formatCurrency } from '@/lib/utils';
import { ACHIEVEMENT_TYPES } from '@/lib/constants';

import { JarVisualizer } from '@/components/JarVisualizer';
import { GoalCard } from '@/components/GoalCard';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ActionButton } from '@/components/ActionButton';
import { SavingRuleConfig } from '@/components/SavingRuleConfig';

export default function HomePage() {
  const { user } = useMiniKit();
  
  // State management
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [savingRules, setSavingRules] = useState<SavingRule[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [showRuleConfig, setShowRuleConfig] = useState(false);
  const [showNewGoalForm, setShowNewGoalForm] = useState(false);
  const [depositAmount, setDepositAmount] = useState<string>('');
  const [isDepositing, setIsDepositing] = useState(false);

  // Initialize with sample data
  useEffect(() => {
    const sampleGoals: SavingsGoal[] = [
      {
        goalId: generateId(),
        userId: user?.fid?.toString() || 'demo',
        name: 'Vacation',
        targetAmount: 2000,
        currentAmount: 750,
        visualStyle: 'vacation',
        creationDate: new Date(),
        status: 'active',
      },
      {
        goalId: generateId(),
        userId: user?.fid?.toString() || 'demo',
        name: 'Emergency Fund',
        targetAmount: 5000,
        currentAmount: 3200,
        visualStyle: 'emergency',
        creationDate: new Date(),
        status: 'active',
      },
      {
        goalId: generateId(),
        userId: user?.fid?.toString() || 'demo',
        name: 'New Laptop',
        targetAmount: 1500,
        currentAmount: 1500,
        visualStyle: 'default',
        creationDate: new Date(),
        status: 'completed',
      },
    ];

    const sampleAchievements: Achievement[] = [
      {
        achievementId: generateId(),
        userId: user?.fid?.toString() || 'demo',
        name: ACHIEVEMENT_TYPES.FIRST_GOAL.name,
        description: ACHIEVEMENT_TYPES.FIRST_GOAL.description,
        dateEarned: new Date(),
        type: 'milestone',
        icon: ACHIEVEMENT_TYPES.FIRST_GOAL.icon,
      },
      {
        achievementId: generateId(),
        userId: user?.fid?.toString() || 'demo',
        name: ACHIEVEMENT_TYPES.STREAK_5.name,
        description: ACHIEVEMENT_TYPES.STREAK_5.description,
        dateEarned: new Date(),
        type: 'streak',
        icon: ACHIEVEMENT_TYPES.STREAK_5.icon,
      },
    ];

    setGoals(sampleGoals);
    setAchievements(sampleAchievements);
    setSelectedGoal(sampleGoals[0]);
  }, [user]);

  const handleAddFunds = async (goalId: string) => {
    if (!depositAmount || isDepositing) return;
    
    setIsDepositing(true);
    
    try {
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const amount = parseFloat(depositAmount);
      setGoals(prev => prev.map(goal => 
        goal.goalId === goalId 
          ? { ...goal, currentAmount: goal.currentAmount + amount }
          : goal
      ));
      
      // Check for achievements
      const updatedGoal = goals.find(g => g.goalId === goalId);
      if (updatedGoal) {
        const newProgress = ((updatedGoal.currentAmount + amount) / updatedGoal.targetAmount) * 100;
        
        if (newProgress >= 50 && updatedGoal.currentAmount < updatedGoal.targetAmount * 0.5) {
          // 50% milestone achievement
          const newAchievement: Achievement = {
            achievementId: generateId(),
            userId: user?.fid?.toString() || 'demo',
            name: ACHIEVEMENT_TYPES.GOAL_50.name,
            description: ACHIEVEMENT_TYPES.GOAL_50.description,
            dateEarned: new Date(),
            type: 'milestone',
            icon: ACHIEVEMENT_TYPES.GOAL_50.icon,
          };
          setAchievements(prev => [...prev, newAchievement]);
        }
        
        if (newProgress >= 100) {
          // Goal completion achievement
          const newAchievement: Achievement = {
            achievementId: generateId(),
            userId: user?.fid?.toString() || 'demo',
            name: ACHIEVEMENT_TYPES.GOAL_COMPLETE.name,
            description: ACHIEVEMENT_TYPES.GOAL_COMPLETE.description,
            dateEarned: new Date(),
            type: 'goal-completion',
            icon: ACHIEVEMENT_TYPES.GOAL_COMPLETE.icon,
          };
          setAchievements(prev => [...prev, newAchievement]);
        }
      }
      
      setDepositAmount('');
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsDepositing(false);
    }
  };

  const handleCreateGoal = (goalData: Partial<SavingsGoal>) => {
    const newGoal: SavingsGoal = {
      goalId: generateId(),
      userId: user?.fid?.toString() || 'demo',
      name: goalData.name || 'New Goal',
      targetAmount: goalData.targetAmount || 1000,
      currentAmount: 0,
      visualStyle: goalData.visualStyle || 'default',
      creationDate: new Date(),
      status: 'active',
    };
    
    setGoals(prev => [...prev, newGoal]);
    setShowNewGoalForm(false);
  };

  const handleCreateRule = (ruleData: Omit<SavingRule, 'ruleId' | 'userId'>) => {
    const newRule: SavingRule = {
      ruleId: generateId(),
      userId: user?.fid?.toString() || 'demo',
      ...ruleData,
    };
    
    setSavingRules(prev => [...prev, newRule]);
  };

  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const activeGoals = goals.filter(goal => goal.status === 'active');
  const completedGoals = goals.filter(goal => goal.status === 'completed');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Jarvis</h1>
              <p className="text-sm text-gray-600">Your savings companion</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowRuleConfig(true)}
                className="p-2 text-gray-600 hover:text-primary transition-colors"
              >
                <Settings size={20} />
              </button>
              <div className="flex items-center space-x-1">
                <Trophy size={16} className="text-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">
                  {achievements.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(totalSaved)}
            </div>
            <div className="text-xs text-gray-600">Total Saved</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {activeGoals.length}
            </div>
            <div className="text-xs text-gray-600">Active Goals</div>
          </div>
          <div className="bg-surface rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {completedGoals.length}
            </div>
            <div className="text-xs text-gray-600">Completed</div>
          </div>
        </div>

        {/* Featured Goal */}
        {selectedGoal && (
          <motion.div
            className="bg-surface rounded-lg p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Featured Goal
              </h2>
              <JarVisualizer 
                goal={selectedGoal} 
                size="lg"
                onClick={() => {}}
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm font-semibold text-primary">
                  {formatCurrency(selectedGoal.currentAmount)} / {formatCurrency(selectedGoal.targetAmount)}
                </span>
              </div>
              
              {selectedGoal.status === 'active' && (
                <div className="space-y-3">
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="Enter amount to add"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    min="0"
                    step="0.01"
                  />
                  <ActionButton
                    variant="primary"
                    onClick={() => handleAddFunds(selectedGoal.goalId)}
                    disabled={!depositAmount || isDepositing}
                    loading={isDepositing}
                    className="w-full"
                    icon={<Plus size={16} />}
                  >
                    Add Funds
                  </ActionButton>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Goals List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Your Goals</h2>
            <ActionButton
              variant="secondary"
              size="sm"
              onClick={() => setShowNewGoalForm(true)}
              icon={<Plus size={16} />}
            >
              New Goal
            </ActionButton>
          </div>
          
          <div className="space-y-3">
            {goals.map((goal) => (
              <GoalCard
                key={goal.goalId}
                goal={goal}
                variant={goal.status === 'completed' ? 'completed' : 'active'}
                onAddFunds={handleAddFunds}
                onEdit={(goalId) => {
                  const goal = goals.find(g => g.goalId === goalId);
                  if (goal) setSelectedGoal(goal);
                }}
              />
            ))}
          </div>
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
            <div className="flex flex-wrap gap-3">
              {achievements.map((achievement) => (
                <AchievementBadge
                  key={achievement.achievementId}
                  achievement={achievement}
                  size="md"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showRuleConfig && (
          <SavingRuleConfig
            goals={activeGoals}
            onSaveRule={handleCreateRule}
            onClose={() => setShowRuleConfig(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
