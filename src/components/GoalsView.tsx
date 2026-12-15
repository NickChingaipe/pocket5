import React, { useState } from 'react';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { GoalIcon, GOAL_ICON_OPTIONS } from './GoalIcon';
import { formatMwk } from '../services/feeCalculator';
import { MAX_ACTIVE_GOALS } from '../services/storageService';
import { GoalIconKey, SavingsGoal } from '../types/pocket5';

interface GoalsViewProps {
  userId: string;
  goals: SavingsGoal[];
  onSaveGoal: (goal: SavingsGoal) => void;
  onDeleteGoal: (goalId: string) => void;
  onStartDepositToGoal: (goalId: string) => void;
  externalCreateTrigger: boolean;
  onResetExternalCreateTrigger: () => void;
}

const SUGGESTED_TEMPLATES: {
  name: string;
  iconKey: GoalIconKey;
  suggestedTarget: number;
}[] = [
  { name: 'Emergency Fund', iconKey: 'shield', suggestedTarget: 50000 },
  { name: 'School Fees', iconKey: 'graduation', suggestedTarget: 85000 },
  { name: 'New Sofa', iconKey: 'sofa', suggestedTarget: 180000 },
  { name: 'Business Equipment', iconKey: 'briefcase', suggestedTarget: 120000 },
  { name: 'New Phone', iconKey: 'smartphone', suggestedTarget: 150000 },
  { name: 'Car', iconKey: 'car', suggestedTarget: 1500000 },
  { name: 'House Construction', iconKey: 'home', suggestedTarget: 800000 },
];

export const GoalsView: React.FC<GoalsViewProps> = ({
  userId,
  goals,
  onSaveGoal,
  onDeleteGoal,
  onStartDepositToGoal,
  externalCreateTrigger,
  onResetExternalCreateTrigger,
}) => {
  const activeGoals = goals.filter((g) => g.isActive);
  const canCreate = activeGoals.length < MAX_ACTIVE_GOALS;

  const [modalOpen, setModalOpen] = useState(externalCreateTrigger);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [iconKey, setIconKey] = useState<GoalIconKey>('target');
  const [formError, setFormError] = useState<string | null>(null);

  React.useEffect(() => {
    if (externalCreateTrigger) {
      if (canCreate) {
        openCreateModal();
      }
      onResetExternalCreateTrigger();
    }
  }, [externalCreateTrigger, canCreate, onResetExternalCreateTrigger]);

  const openCreateModal = () => {
    setEditingGoal(null);
    setName('');
    setTargetAmount('');
    setTargetDate('');
    setIconKey('target');
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setName(goal.name);
    setTargetAmount(String(goal.targetAmountMwk));
    setTargetDate(goal.targetDate || '');
    setIconKey(goal.iconKey);
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (name.trim().length < 2) {
      setFormError('Please give your goal a clear name.');
      return;
    }

    const parsedTarget = Math.round(Number(targetAmount));
    if (!Number.isFinite(parsedTarget) || parsedTarget < 500) {
      setFormError('Please enter a target amount of at least MK 500.');
      return;
    }

    if (!editingGoal && !canCreate) {
      setFormError(`You can have up to ${MAX_ACTIVE_GOALS} active savings goals.`);
      return;
    }

    const goal: SavingsGoal = editingGoal
      ? {
          ...editingGoal,
          name: name.trim(),
          targetAmountMwk: parsedTarget,
          targetDate: targetDate || undefined,
          iconKey,
        }
      : {
          id: `goal_${Date.now()}`,
          userId,
          name: name.trim(),
          category: 'Custom goal',
          iconKey,
          targetAmountMwk: parsedTarget,
          currentAmountMwk: 0,
          createdAt: new Date().toISOString(),
          targetDate: targetDate || undefined,
          isActive: true,
        };

    onSaveGoal(goal);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
            My Savings Goals
          </h1>
          <p className="text-sm text-[#3D4A45]">
            Active goals: <strong className="font-mono">{activeGoals.length}</strong> of{' '}
            <strong className="font-mono">{MAX_ACTIVE_GOALS}</strong> · Contributions
            are always flexible with no monthly obligation.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          disabled={!canCreate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create a Goal
        </button>
      </div>

      {!canCreate && (
        <div className="bg-[#EFF3F1] border border-[#DCE3DF] rounded-xl px-4 py-3 text-sm text-[#3D4A45]">
          You currently have {MAX_ACTIVE_GOALS} active goals, which is the maximum
          per account so your savings stay focused. Edit or remove an empty goal if
          you want to add a new one.
        </div>
      )}

      {activeGoals.length === 0 ? (
        <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 text-center space-y-4">
          <p className="font-display text-lg font-semibold text-[#111816]">
            No goals created yet
          </p>
          <p className="text-sm text-[#54635D] max-w-md mx-auto">
            You don&apos;t need five goals—one is plenty to start. Pick an example or
            name your own.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create your first goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {activeGoals.map((goal) => {
            const pct =
              goal.targetAmountMwk > 0
                ? Math.min(
                    100,
                    Math.round(
                      (goal.currentAmountMwk / goal.targetAmountMwk) * 100
                    )
                  )
                : 0;
            const remaining = Math.max(
              0,
              goal.targetAmountMwk - goal.currentAmountMwk
            );

            return (
              <article
                key={goal.id}
                className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-lg bg-[#EFF3F1] text-[#0D5C46] inline-flex items-center justify-center shrink-0">
                      <GoalIcon iconKey={goal.iconKey} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-bold text-[#111816] truncate">
                        {goal.name}
                      </h2>
                      <p className="text-xs text-[#54635D]">
                        Flexible · Created{' '}
                        {new Date(goal.createdAt).toLocaleDateString('en-MW', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                        {goal.targetDate &&
                          ` · Target ${new Date(goal.targetDate).toLocaleDateString(
                            'en-MW',
                            {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            }
                          )}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(goal)}
                      aria-label={`Edit ${goal.name}`}
                      className="w-9 h-9 rounded-lg hover:bg-[#EFF3F1] text-[#3D4A45] inline-flex items-center justify-center cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {goal.currentAmountMwk === 0 && (
                      <button
                        type="button"
                        onClick={() => onDeleteGoal(goal.id)}
                        aria-label={`Remove ${goal.name}`}
                        className="w-9 h-9 rounded-lg hover:bg-[#FEF2F2] text-[#B91C1C] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-mono tabular-nums text-xl font-bold text-[#111816]">
                      {formatMwk(goal.currentAmountMwk)}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#54635D]">
                      Target: {formatMwk(goal.targetAmountMwk)} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 bg-[#EFF3F1] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D5C46] rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#54635D]">
                    {remaining === 0
                      ? 'Goal target reached — you can still add or withdraw anytime.'
                      : `${formatMwk(remaining)} remaining toward your target`}
                  </p>
                </div>

                <div className="pt-1 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onStartDepositToGoal(goal.id)}
                    className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
                  >
                    Add money
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create / Edit Goal Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111816]/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#DCE3DF] rounded-xl max-w-lg w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#DCE3DF] pb-3">
              <h2 className="font-display text-xl font-bold text-[#111816]">
                {editingGoal ? 'Edit savings goal' : 'Create a savings goal'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg hover:bg-[#EFF3F1] inline-flex items-center justify-center text-[#3D4A45] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!editingGoal && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#54635D]">
                  Quick goal ideas (tap to fill)
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.name}
                      type="button"
                      onClick={() => {
                        setName(tpl.name);
                        setIconKey(tpl.iconKey);
                        setTargetAmount(String(tpl.suggestedTarget));
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-[#F7F8F7] border border-[#DCE3DF] hover:bg-[#EFF3F1] rounded-lg text-[#111816] cursor-pointer"
                    >
                      {tpl.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {formError && (
              <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="goal-name"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Goal name
                </label>
                <input
                  id="goal-name"
                  type="text"
                  required
                  maxLength={40}
                  placeholder="e.g. School Fees or New Sofa"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="goal-target"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Target amount (MK)
                  </label>
                  <input
                    id="goal-target"
                    type="number"
                    required
                    min={500}
                    step={100}
                    placeholder="50000"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="goal-date"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Target date{' '}
                    <span className="text-[#54635D] font-normal">(optional)</span>
                  </label>
                  <input
                    id="goal-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-[#111816]">Choose an icon</p>
                <div className="grid grid-cols-5 gap-2">
                  {GOAL_ICON_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setIconKey(opt.key)}
                      className={`py-2.5 px-2 rounded-lg border flex flex-col items-center gap-1 text-[11px] font-medium cursor-pointer ${
                        iconKey === opt.key
                          ? 'border-[#0D5C46] bg-[#EFF3F1] text-[#0D5C46]'
                          : 'border-[#DCE3DF] bg-white text-[#54635D] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      <GoalIcon iconKey={opt.key} className="w-4 h-4" />
                      <span className="truncate max-w-full">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#54635D]">
                Saving toward this goal is flexible—contribute MK 500 or MK 10,000
                whenever you can, with no fixed monthly deadline.
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-[#3D4A45] hover:bg-[#EFF3F1] rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
                >
                  {editingGoal ? 'Save changes' : 'Create goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
