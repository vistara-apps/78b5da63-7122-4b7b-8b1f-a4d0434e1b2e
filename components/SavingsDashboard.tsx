'use client';

import { useState, useEffect } from 'react';
import { SavingsGoal, Transaction, Achievement } from '@/types';
import { JarVisualizer } from './JarVisualizer';
import { GoalCard } from './GoalCard';
import { AchievementBadge } from './AchievementBadge';
import { ActionButton } from './ActionButton';
import { CreateGoalModal } from './CreateGoalModal';
import { DepositModal } from './DepositModal';
import { StreakIndicator } from './StreakIndicator';
import { SavingsSummary } from './SavingsSummary';
import { Plus, Target, Trophy, Settings } from 'lucide-react';

interface SavingsDashboardProps {
  userAddress: string;
}

export function SavingsDashboard({ userAddress }: SavingsDashboardProps) {
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load user data on mount
  useEffect(() => {
    loadUserData();
  }, [userAddress]);

  const loadUserData = async () => {
    try {
      setLoading(true);
      // In a real app, this would fetch from your backend/API
      // For now, we'll use localStorage for demo purposes
      const savedGoals = localStorage.getItem(`jarvis_goals_${userAddress}`);
      const savedTransactions = localStorage.getItem(`jarvis_transactions_${userAddress}`);
      const savedAchievements = localStorage.getItem(`jarvis_achievements_${userAddress}`);

      if (savedGoals) {
        setGoals(JSON.parse(savedGoals));
      }
      if (savedTransactions) {
        setTransactions(JSON.parse(savedTransactions));
      }
      if (savedAchievements) {
        setAchievements(JSON.parse(savedAchievements));
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveGoals = (newGoals: SavingsGoal[]) => {
    localStorage.setItem(`jarvis_goals_${userAddress}`, JSON.stringify(newGoals));
    setGoals(newGoals);
  };

  const saveTransactions = (newTransactions: Transaction[]) => {
    localStorage.setItem(`jarvis_transactions_${userAddress}`, JSON.stringify(newTransactions));
    setTransactions(newTransactions);
  };

  const handleCreateGoal = (goalData: Omit<SavingsGoal, 'goalId' | 'userId' | 'creationDate' | 'currentAmount' | 'status'>) => {
    const newGoal: SavingsGoal = {
      ...goalData,
      goalId: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: userAddress,
      creationDate: new Date(),
      currentAmount: 0,
      status: 'active',
    };

    const updatedGoals = [...goals, newGoal];
    saveGoals(updatedGoals);
    setShowCreateModal(false);
  };

  const handleDeposit = (goalId: string, amount: number) => {
    const newTransaction: Transaction = {
      transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: userAddress,
      amount,
      timestamp: new Date(),
      type: 'deposit',
      relatedGoalId: goalId,
      status: 'completed',
    };

    const updatedTransactions = [...transactions, newTransaction];
    saveTransactions(updatedTransactions);

    // Update goal amount
    const updatedGoals = goals.map(goal =>
      goal.goalId === goalId
        ? { ...goal, currentAmount: goal.currentAmount + amount }
        : goal
    );
    saveGoals(updatedGoals);

    setShowDepositModal(false);
    setSelectedGoal(null);
  };

  const activeGoals = goals.filter(goal => goal.status === 'active');
  const completedGoals = goals.filter(goal => goal.status === 'completed');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary">Loading your savings data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-primary">Your Savings Dashboard</h1>
        <p className="text-secondary">Track your progress and build wealth</p>
      </div>

      {/* Streak Indicator */}
      <StreakIndicator transactions={transactions} />

      {/* Savings Summary */}
      <SavingsSummary goals={goals} transactions={transactions} />

      {/* Quick Actions */}
      <div className="flex gap-3">
        <ActionButton
          onClick={() => setShowCreateModal(true)}
          className="flex-1"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Goal
        </ActionButton>
        {activeGoals.length > 0 && (
          <ActionButton
            variant="secondary"
            onClick={() => setShowDepositModal(true)}
            className="flex-1"
          >
            <Target className="w-4 h-4 mr-2" />
            Add Funds
          </ActionButton>
        )}
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary">Active Goals</h2>
          <div className="space-y-4">
            {activeGoals.map(goal => (
              <JarVisualizer
                key={goal.goalId}
                goal={goal}
                onDeposit={(amount) => handleDeposit(goal.goalId, amount)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Completed Goals
          </h2>
          <div className="grid gap-3">
            {completedGoals.map(goal => (
              <GoalCard
                key={goal.goalId}
                goal={goal}
                variant="completed"
              />
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Achievements
          </h2>
          <div className="grid grid-cols-4 gap-3">
            {achievements.map(achievement => (
              <AchievementBadge
                key={achievement.achievementId}
                achievement={achievement}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {goals.length === 0 && (
        <div className="text-center py-12 space-y-4">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <Target className="w-8 h-8 text-accent" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">No savings goals yet</h3>
            <p className="text-secondary">Create your first savings goal to start building wealth</p>
          </div>
          <ActionButton onClick={() => setShowCreateModal(true)}>
            Create Your First Goal
          </ActionButton>
        </div>
      )}

      {/* Modals */}
      {showCreateModal && (
        <CreateGoalModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateGoal}
        />
      )}

      {showDepositModal && activeGoals.length > 0 && (
        <DepositModal
          goals={activeGoals}
          onClose={() => setShowDepositModal(false)}
          onDeposit={handleDeposit}
        />
      )}
    </div>
  );
}

