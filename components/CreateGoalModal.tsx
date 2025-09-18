'use client';

import { useState } from 'react';
import { SavingsGoal } from '@/types';
import { ActionButton } from './ActionButton';
import { X, Target } from 'lucide-react';

interface CreateGoalModalProps {
  onClose: () => void;
  onCreate: (goal: Omit<SavingsGoal, 'goalId' | 'userId' | 'creationDate' | 'currentAmount' | 'status'>) => void;
}

export function CreateGoalModal({ onClose, onCreate }: CreateGoalModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    description: '',
    visualStyle: 'classic' as const,
    deadline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.targetAmount) {
      return;
    }

    const goal: Omit<SavingsGoal, 'goalId' | 'userId' | 'creationDate' | 'currentAmount' | 'status'> = {
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      description: formData.description || undefined,
      visualStyle: formData.visualStyle,
      deadline: formData.deadline ? new Date(formData.deadline) : undefined,
    };

    onCreate(goal);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-card max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-accent" />
              </div>
              <h2 className="text-xl font-semibold text-primary">Create New Goal</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-secondary" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Goal Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., New Laptop, Vacation Fund"
                className="input w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Target Amount (ETH) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={formData.targetAmount}
                onChange={(e) => handleInputChange('targetAmount', e.target.value)}
                placeholder="0.00"
                className="input w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Optional description of your goal"
                className="input w-full resize-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Visual Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'classic', label: 'Classic', color: 'from-amber-400 to-amber-600' },
                  { value: 'modern', label: 'Modern', color: 'from-blue-400 to-blue-600' },
                  { value: 'premium', label: 'Premium', color: 'from-purple-400 to-purple-600' },
                ].map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    onClick={() => handleInputChange('visualStyle', style.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.visualStyle === style.value
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className={`w-full h-8 rounded bg-gradient-to-r ${style.color} mb-2`} />
                    <p className="text-xs font-medium text-primary">{style.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Deadline (Optional)
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
                className="input w-full"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <ActionButton
                type="button"
                variant="secondary"
                onClick={onClose}
                className="flex-1"
              >
                Cancel
              </ActionButton>
              <ActionButton
                type="submit"
                className="flex-1"
                disabled={!formData.name || !formData.targetAmount}
              >
                Create Goal
              </ActionButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

