'use client';

import { SavingsGoal, Transaction } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { TrendingUp, Target, PiggyBank, Calendar } from 'lucide-react';

interface SavingsSummaryProps {
  goals: SavingsGoal[];
  transactions: Transaction[];
}

export function SavingsSummary({ goals, transactions }: SavingsSummaryProps) {
  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const activeGoals = goals.filter(goal => goal.status === 'active').length;
  const completedGoals = goals.filter(goal => goal.status === 'completed').length;
  const totalDeposits = transactions.filter(t => t.type === 'deposit').length;

  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold text-primary">Savings Summary</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
            <PiggyBank className="w-6 h-6 text-accent" />
          </div>
          <p className="text-2xl font-bold text-primary">{formatCurrency(totalSaved)}</p>
          <p className="text-sm text-secondary">Total Saved</p>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{Math.round(overallProgress)}%</p>
          <p className="text-sm text-secondary">Overall Progress</p>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Target className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{activeGoals}</p>
          <p className="text-sm text-secondary">Active Goals</p>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Calendar className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{totalDeposits}</p>
          <p className="text-sm text-secondary">Total Deposits</p>
        </div>
      </div>

      {completedGoals > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-secondary">Goals Completed</span>
            <span className="text-sm font-semibold text-green-600">{completedGoals}</span>
          </div>
        </div>
      )}
    </div>
  );
}

