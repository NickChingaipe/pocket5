import React from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Plus,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import {
  DashboardTab,
  SavingsGoal,
  TransactionRecord,
  UserProfile,
} from '../types/pocket5';
import { GoalIcon } from './GoalIcon';
import { formatMwk, getChannelDisplayName } from '../services/feeCalculator';
import { MAX_ACTIVE_GOALS } from '../services/storageService';

interface OverviewViewProps {
  user: UserProfile;
  goals: SavingsGoal[];
  transactions: TransactionRecord[];
  onNavigate: (tab: DashboardTab) => void;
  onStartDepositToGoal: (goalId: string) => void;
  onOpenCreateGoal: () => void;
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-MW', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  user,
  goals,
  transactions,
  onNavigate,
  onStartDepositToGoal,
  onOpenCreateGoal,
}) => {
  const firstName = user.fullName.split(' ')[0] || user.fullName;
  const activeGoals = goals.filter((g) => g.isActive);
  const totalAllocated = activeGoals.reduce(
    (sum, g) => sum + g.currentAmountMwk,
    0
  );
  // In Pocket5, confirmed deposits reconcile to customer balance across active goals
  const totalSavingsBalance = totalAllocated;
  const recentTransactions = transactions.slice(0, 5);
  const canCreateMoreGoals = activeGoals.length < MAX_ACTIVE_GOALS;

  return (
    <div className="space-y-8">
      {/* Greeting & Primary Actions */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111816]">
            Good morning, {firstName}.
          </h1>
          <p className="text-sm sm:text-base text-[#3D4A45]">
            Every little bit you keep brings you closer to something.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('deposit')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowDownLeft className="w-4 h-4" />
            Deposit Money
          </button>
          <button
            type="button"
            onClick={onOpenCreateGoal}
            disabled={!canCreateMoreGoals}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#111816] bg-white border border-[#DCE3DF] hover:bg-[#EFF3F1] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create a Goal
          </button>
        </div>
      </section>

      {/* Summary Metrics Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#54635D]">
            Total savings balance (Demo)
          </p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#111816]">
            {formatMwk(totalSavingsBalance)}
          </p>
          <p className="text-xs text-[#54635D]">
            No compulsory monthly deposits
          </p>
        </div>

        <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#54635D]">
            Allocated to savings goals
          </p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#0D5C46]">
            {formatMwk(totalAllocated)}
          </p>
          <p className="text-xs text-[#54635D]">
            Assigned across your goals
          </p>
        </div>

        <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1.5">
          <p className="text-xs font-medium text-[#54635D]">
            Active savings goals
          </p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#111816]">
            {activeGoals.length}{' '}
            <span className="text-base font-normal text-[#54635D]">
              of {MAX_ACTIVE_GOALS}
            </span>
          </p>
          <p className="text-xs text-[#54635D]">
            {canCreateMoreGoals
              ? `You can add ${MAX_ACTIVE_GOALS - activeGoals.length} more`
              : 'Maximum of 5 active goals reached'}
          </p>
        </div>
      </section>

      {/* Your Savings Goals */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111816]">
              Your Savings Goals
            </h2>
            <p className="text-xs sm:text-sm text-[#54635D]">
              Flexible contributions · Add any amount whenever you earn
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('goals')}
            className="text-sm font-medium text-[#0D5C46] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            Manage goals
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {activeGoals.length === 0 ? (
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 text-center space-y-4">
            <div className="w-11 h-11 rounded-lg bg-[#EFF3F1] text-[#0D5C46] inline-flex items-center justify-center mx-auto">
              <Target className="w-5 h-5" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-display text-lg font-semibold text-[#111816]">
                Start with one simple goal
              </h3>
              <p className="text-sm text-[#54635D]">
                Give your savings a clear purpose—like School Fees, Emergency
                Fund, or Business Equipment. One goal is enough to get started.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCreateGoal}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create your first goal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
              return (
                <article
                  key={goal.id}
                  className="bg-white border border-[#DCE3DF] rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-lg bg-[#EFF3F1] text-[#0D5C46] inline-flex items-center justify-center shrink-0">
                          <GoalIcon iconKey={goal.iconKey} className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-base text-[#111816] truncate">
                            {goal.name}
                          </h3>
                          <p className="text-xs text-[#54635D] truncate">
                            Flexible contributions
                          </p>
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#0D5C46] whitespace-nowrap">
                        {pct}%
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="font-mono tabular-nums font-bold text-[#111816]">
                          {formatMwk(goal.currentAmountMwk)}
                        </span>
                        <span className="font-mono tabular-nums text-xs text-[#54635D]">
                          of {formatMwk(goal.targetAmountMwk)}
                        </span>
                      </div>
                      <div className="h-2 bg-[#EFF3F1] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0D5C46] rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#54635D]">
                      <span>Created {formatShortDate(goal.createdAt)}</span>
                      {goal.targetDate && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Target {formatShortDate(goal.targetDate)}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartDepositToGoal(goal.id)}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-[#0D5C46] bg-[#EFF3F1] hover:bg-[#DFEAE4] rounded-lg transition-colors cursor-pointer"
                  >
                    Add money
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Transactions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#111816]">
            Recent transactions
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('transactions')}
            className="text-sm font-medium text-[#0D5C46] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white border border-[#DCE3DF] rounded-xl overflow-hidden">
          {recentTransactions.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-[#111816]">
                No transactions yet
              </p>
              <p className="text-xs text-[#54635D]">
                When you try a simulated Airtel Money deposit, it will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE3DF]">
              {recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F7F8F7] transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#111816]">
                      <span className="truncate">{tx.goalName}</span>
                      <span aria-hidden="true" className="text-[#54635D]">
                        ·
                      </span>
                      <span className="text-xs font-mono text-[#54635D]">
                        {tx.reference}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#54635D]">
                      <span>{getChannelDisplayName(tx.channel)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatShortDate(tx.createdAt)}</span>
                      {tx.feeMwk > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            Fee {formatMwk(tx.feeMwk)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <StatusIndicator status={tx.status} />
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#111816]">
                      {tx.status === 'successful'
                        ? `+${formatMwk(tx.netCreditedMwk)}`
                        : formatMwk(tx.grossAmountMwk)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const StatusIndicator: React.FC<{
  status: TransactionRecord['status'];
}> = ({ status }) => {
  switch (status) {
    case 'successful':
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#166534]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Successful
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309]">
          <Clock className="w-3.5 h-3.5" />
          Pending
        </span>
      );
    case 'failed':
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
          <XCircle className="w-3.5 h-3.5" />
          Failed
        </span>
      );
    case 'reversed':
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3D4A45]">
          <RotateCcw className="w-3.5 h-3.5" />
          Reversed
        </span>
      );
  }
};
