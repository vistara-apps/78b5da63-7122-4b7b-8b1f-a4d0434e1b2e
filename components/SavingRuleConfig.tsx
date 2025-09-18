'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SavingRule, SavingsGoal } from '@/lib/types';
import { ActionButton } from './ActionButton';

interface SavingRuleConfigProps {
  goals: SavingsGoal[];
  onSaveRule: (rule: Omit<SavingRule, 'ruleId' | 'userId'>) => void;
  onClose: () => void;
}

export function SavingRuleConfig({ goals, onSaveRule, onClose }: SavingRuleConfigProps) {
  const [ruleType, setRuleType] = useState<'round-up' | 'percentage' | 'fixed-amount'>('round-up');
  const [amount, setAmount] = useState<number>(0);
  const [targetGoalId, setTargetGoalId] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetGoalId) return;

    onSaveRule({
      type: ruleType,
      amount,
      targetGoalId,
      isActive: true,
    });
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-surface rounded-lg p-6 w-full max-w-md"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Setup Auto-Save Rule</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rule Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rule Type
            </label>
            <select
              value={ruleType}
              onChange={(e) => setRuleType(e.target.value as any)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="round-up">Round-up spare change</option>
              <option value="percentage">Percentage of income</option>
              <option value="fixed-amount">Fixed amount weekly</option>
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {ruleType === 'round-up' ? 'Multiplier' : 
               ruleType === 'percentage' ? 'Percentage (%)' : 
               'Amount ($)'}
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              min="0"
              step={ruleType === 'percentage' ? '0.1' : '0.01'}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder={
                ruleType === 'round-up' ? '1' :
                ruleType === 'percentage' ? '10' :
                '25'
              }
            />
          </div>

          {/* Target Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Savings Goal
            </label>
            <select
              value={targetGoalId}
              onChange={(e) => setTargetGoalId(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            >
              <option value="">Select a goal...</option>
              {goals.map((goal) => (
                <option key={goal.goalId} value={goal.goalId}>
                  {goal.name}
                </option>
              ))}
            </select>
          </div>

          {/* Rule Description */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              {ruleType === 'round-up' && 
                `Round up your transactions and save the spare change${amount > 1 ? ` (×${amount})` : ''}.`}
              {ruleType === 'percentage' && 
                `Save ${amount}% of your incoming funds automatically.`}
              {ruleType === 'fixed-amount' && 
                `Save $${amount} every week automatically.`}
            </p>
          </div>

          <div className="flex space-x-3 pt-4">
            <ActionButton
              variant="secondary"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </ActionButton>
            <ActionButton
              variant="primary"
              type="submit"
              className="flex-1"
              disabled={!targetGoalId}
            >
              Create Rule
            </ActionButton>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
