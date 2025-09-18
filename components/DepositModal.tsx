'use client';

import { useState } from 'react';
import { SavingsGoal } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { ActionButton } from './ActionButton';
import { X, Plus } from 'lucide-react';

interface DepositModalProps {
  goals: SavingsGoal[];
  onClose: () => void;
  onDeposit: (goalId: string, amount: number) => void;
}

export function DepositModal({ goals, onClose, onDeposit }: DepositModalProps) {
  const [selectedGoalId, setSelectedGoalId] = useState<string>('');
  const [customAmount, setCustomAmount] = useState('');

  const selectedGoal = goals.find(goal => goal.goalId === selectedGoalId);

  const quickAmounts = [0.01, 0.05, 0.1, 0.25, 0.5, 1.0];

  const handleDeposit = (amount: number) => {
    if (!selectedGoalId) return;

    onDeposit(selectedGoalId, amount);
  };

  const handleCustomDeposit = () => {
    const amount = parseFloat(customAmount);
    if (!isNaN(amount) && amount > 0) {
      handleDeposit(amount);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-card max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Plus className="w-5 h-5 text-accent" />
              </div>
              <h2 className="text-xl font-semibold text-primary">Add Funds</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-secondary" />
            </button>
          </div>

          {/* Goal Selection */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Select Goal
              </label>
              <select
                value={selectedGoalId}
                onChange={(e) => setSelectedGoalId(e.target.value)}
                className="input w-full"
              >
                <option value="">Choose a goal...</option>
                {goals.map(goal => (
                  <option key={goal.goalId} value={goal.goalId}>
                    {goal.name} ({formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)})
                  </option>
                ))}
              </select>
            </div>

            {selectedGoal && (
              <div className="card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-primary">{selectedGoal.name}</h3>
                  <span className="text-sm text-secondary">
                    {formatCurrency(selectedGoal.currentAmount)} / {formatCurrency(selectedGoal.targetAmount)}
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min((selectedGoal.currentAmount / selectedGoal.targetAmount) * 100, 100)}%`
                    }}
                  />
                </div>
              </div>
            )}

            {/* Quick Amount Buttons */}
            {selectedGoalId && (
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Quick Amounts
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {quickAmounts.map(amount => (
                    <ActionButton
                      key={amount}
                      onClick={() => handleDeposit(amount)}
                      variant="secondary"
                      className="text-sm"
                    >
                      {formatCurrency(amount)}
                    </ActionButton>
                  ))}
                </div>
              </div>
            )}

            {/* Custom Amount */}
            {selectedGoalId && (
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Custom Amount
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="0.00"
                    className="input flex-1"
                  />
                  <ActionButton
                    onClick={handleCustomDeposit}
                    disabled={!customAmount || parseFloat(customAmount) <= 0}
                  >
                    Add
                  </ActionButton>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <ActionButton
                variant="secondary"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

