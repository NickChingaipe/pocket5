import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Info,
  Plus,
  Smartphone,
  XCircle,
} from 'lucide-react';
import {
  calculateIllustrativeFee,
  formatCompactMwk,
  formatMwk,
  getFeeModelDescription,
} from '../services/feeCalculator';
import {
  PAYMENT_CHANNELS,
  PaymentService,
  SimulatedPaymentSession,
} from '../services/paymentService';
import {
  FeeScheduleConfig,
  PaymentChannel,
  SavingsGoal,
  TransactionRecord,
  UserProfile,
} from '../types/pocket5';

interface DepositViewProps {
  user: UserProfile;
  goals: SavingsGoal[];
  preselectedGoalId?: string | null;
  feeConfig: FeeScheduleConfig;
  onCreatePendingTransaction: (tx: TransactionRecord) => void;
  onResolvePendingTransaction: (
    txId: string,
    outcome: 'successful' | 'failed'
  ) => void;
  onOpenCreateGoal: () => void;
  onGoToTransactions: () => void;
  onGoToSettings: () => void;
}

export const DepositView: React.FC<DepositViewProps> = ({
  user,
  goals,
  preselectedGoalId,
  feeConfig,
  onCreatePendingTransaction,
  onResolvePendingTransaction,
  onOpenCreateGoal,
  onGoToTransactions,
  onGoToSettings,
}) => {
  const activeGoals = goals.filter((g) => g.isActive);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(
    preselectedGoalId && activeGoals.some((g) => g.id === preselectedGoalId)
      ? preselectedGoalId
      : activeGoals[0]?.id || ''
  );
  const [selectedChannel, setSelectedChannel] =
    useState<PaymentChannel>('airtel_money');
  const [amountInput, setAmountInput] = useState<string>('2000');
  const [note, setNote] = useState<string>('');
  const [step, setStep] = useState<'form' | 'confirm' | 'pending' | 'result'>(
    'form'
  );
  const [activeSession, setActiveSession] =
    useState<SimulatedPaymentSession | null>(null);
  const [finalOutcome, setFinalOutcome] = useState<
    'successful' | 'failed' | null
  >(null);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (
      preselectedGoalId &&
      activeGoals.some((g) => g.id === preselectedGoalId)
    ) {
      setSelectedGoalId(preselectedGoalId);
    } else if (!selectedGoalId && activeGoals[0]) {
      setSelectedGoalId(activeGoals[0].id);
    }
  }, [preselectedGoalId, activeGoals, selectedGoalId]);

  const selectedGoal = useMemo(
    () => activeGoals.find((g) => g.id === selectedGoalId) || null,
    [activeGoals, selectedGoalId]
  );

  const numericAmount = Math.max(0, Math.round(Number(amountInput) || 0));
  const breakdown = useMemo(
    () => calculateIllustrativeFee(numericAmount, feeConfig),
    [numericAmount, feeConfig]
  );

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!selectedGoal) {
      setError('Please select or create a savings goal first.');
      return;
    }

    if (numericAmount < 100) {
      setError('Enter an amount of at least MK 100 to test a deposit.');
      return;
    }

    if (breakdown.netDepositedMwk <= 0) {
      setError(
        'The amount entered is not enough to cover the illustrative transaction fee.'
      );
      return;
    }

    setStep('confirm');
  };

  const handleConfirmInitiate = () => {
    if (!selectedGoal) return;
    const session = PaymentService.initiateSimulatedDeposit({
      userId: user.id,
      phoneNumber: user.phoneNumber,
      goal: selectedGoal,
      availableAmountMwk: numericAmount,
      channel: selectedChannel,
      feeConfig,
      note,
    });
    setActiveSession(session);
    onCreatePendingTransaction(session.transaction);
    setStep('pending');
  };

  const handleSimulateOutcome = (outcome: 'successful' | 'failed') => {
    if (!activeSession) return;
    onResolvePendingTransaction(activeSession.transaction.id, outcome);
    setFinalOutcome(outcome);
    setStep('result');
  };

  const handleResetFlow = () => {
    setActiveSession(null);
    setFinalOutcome(null);
    setNote('');
    setStep('form');
  };

  if (activeGoals.length === 0) {
    return (
      <div className="max-w-2xl space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
            Deposit Money
          </h1>
          <p className="text-sm text-[#3D4A45]">
            Choose a savings goal first so we know where your deposit belongs.
          </p>
        </div>

        <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 text-center space-y-4">
          <p className="font-display text-lg font-semibold text-[#111816]">
            Create your first goal before depositing
          </p>
          <p className="text-sm text-[#54635D]">
            Every contribution goes straight into a named goal so your savings stay
            separate from spending money.
          </p>
          <button
            type="button"
            onClick={onOpenCreateGoal}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create a Goal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#0D5C46]">
          Development prototype · Simulated Airtel Money flow
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
          Deposit Money
        </h1>
        <p className="text-sm text-[#3D4A45]">
          Put aside what you have today. Fees are always calculated and shown
          before you confirm.
        </p>
      </div>

      {/* Prototype Explanation Box */}
      <div className="bg-[#EFF3F1] border border-[#DCE3DF] rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#3D4A45]">
        <Info className="w-4 h-4 text-[#0D5C46] shrink-0 mt-0.5" />
        <p>
          <strong className="font-semibold text-[#111816]">
            Development Prototype Notice:
          </strong>{' '}
          Real Airtel Money payments are not connected in this scaffold. Confirming
          creates a simulated <code className="font-mono">pending</code> request so
          you can test both successful and failed provider confirmations safely.
        </p>
      </div>

      {/* Step 1: Deposit Form */}
      {step === 'form' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleContinueToReview}
            className="lg:col-span-7 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5"
          >
            {error && (
              <div className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Payment Method (Airtel Money First) */}
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#111816]">
                1. Choose payment method
              </p>
              <div className="space-y-2">
                {PAYMENT_CHANNELS.map((ch) => {
                  const isAvailable = ch.availability === 'prototype_active';
                  const isSelected = selectedChannel === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => isAvailable && setSelectedChannel(ch.id)}
                      className={`w-full text-left p-3.5 rounded-lg border flex items-center justify-between gap-3 transition-colors ${
                        !isAvailable
                          ? 'border-[#DCE3DF] bg-[#F7F8F7] opacity-60 cursor-not-allowed'
                          : isSelected
                          ? 'border-[#0D5C46] bg-[#EFF3F1] cursor-pointer'
                          : 'border-[#DCE3DF] bg-white hover:bg-[#F7F8F7] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-white border border-[#DCE3DF] inline-flex items-center justify-center text-[#0D5C46] shrink-0">
                          {ch.id === 'bank_transfer' ? (
                            <Building2 className="w-4 h-4" />
                          ) : (
                            <Smartphone className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#111816]">
                            {ch.name}
                          </p>
                          <p className="text-xs text-[#54635D] truncate">
                            {ch.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#0D5C46] whitespace-nowrap shrink-0">
                        {isAvailable ? 'Selected' : 'Coming soon'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Goal Selector */}
            <div className="space-y-2">
              <label
                htmlFor="deposit-goal"
                className="block text-sm font-semibold text-[#111816]"
              >
                2. Choose savings goal
              </label>
              <select
                id="deposit-goal"
                value={selectedGoalId}
                onChange={(e) => setSelectedGoalId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm font-medium text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
              >
                {activeGoals.map((goal) => (
                  <option key={goal.id} value={goal.id}>
                    {goal.name} ({formatMwk(goal.currentAmountMwk)} /{' '}
                    {formatMwk(goal.targetAmountMwk)})
                  </option>
                ))}
              </select>
            </div>

            {/* Amount Available */}
            <div className="space-y-2.5">
              <label
                htmlFor="deposit-amount"
                className="block text-sm font-semibold text-[#111816]"
              >
                3. Amount you have available (MWK)
              </label>
              <div className="grid grid-cols-5 gap-2">
                {[500, 1000, 2000, 5000, 10000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmountInput(String(amt))}
                    className={`py-2 px-1 text-xs font-mono tabular-nums font-medium rounded-lg border cursor-pointer ${
                      numericAmount === amt
                        ? 'bg-[#0D5C46] text-white border-[#0D5C46]'
                        : 'bg-[#F7F8F7] text-[#111816] border-[#DCE3DF] hover:bg-[#EFF3F1]'
                    }`}
                  >
                    {amt >= 1000 ? `${amt / 1000}k` : amt}
                  </button>
                ))}
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-[#54635D]">
                  MK
                </span>
                <input
                  id="deposit-amount"
                  type="number"
                  min={100}
                  step={50}
                  required
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-base font-semibold text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
              </div>
            </div>

            {/* Optional Note */}
            <div className="space-y-1.5">
              <label
                htmlFor="deposit-note"
                className="block text-sm font-medium text-[#111816]"
              >
                Note <span className="text-[#54635D] font-normal">(optional)</span>
              </label>
              <input
                id="deposit-note"
                type="text"
                maxLength={60}
                placeholder="e.g. Today's shop sales"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Review fee &amp; deposit summary
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Live Transparent Fee Breakdown Panel */}
          <aside className="lg:col-span-5 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-[#DCE3DF] pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#111816]">
                  Fee &amp; Deposit Breakdown
                </h2>
                <p className="text-xs text-[#54635D]">{feeConfig.label}</p>
              </div>
              <button
                type="button"
                onClick={onGoToSettings}
                className="text-xs font-medium text-[#0D5C46] hover:underline whitespace-nowrap cursor-pointer"
              >
                Configure fee
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#3D4A45]">
                <span>Amount available</span>
                <span className="font-mono tabular-nums font-medium text-[#111816]">
                  {formatMwk(breakdown.availableAmountMwk)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#3D4A45]">
                <span>Illustrative Airtel Money fee</span>
                <span className="font-mono tabular-nums font-medium text-[#111816]">
                  {formatMwk(breakdown.feeMwk)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#3D4A45]">
                <span>Total requested from Airtel Money</span>
                <span className="font-mono tabular-nums font-medium text-[#111816]">
                  {formatMwk(breakdown.totalCustomerPaysMwk)}
                </span>
              </div>
              <div className="border-t border-[#DCE3DF] pt-3 flex items-baseline justify-between">
                <span className="font-semibold text-[#111816]">
                  Reaches &ldquo;{selectedGoal?.name || 'Goal'}&rdquo;
                </span>
                <span className="font-mono tabular-nums text-2xl font-bold text-[#0D5C46]">
                  {formatMwk(breakdown.netDepositedMwk)}
                </span>
              </div>
            </div>

            <div className="bg-[#F7F8F7] rounded-lg p-3.5 text-xs text-[#54635D] space-y-1.5 leading-relaxed">
              <p className="font-semibold text-[#111816]">
                Fee model:{' '}
                {feeConfig.model === 'deduct_from_deposit'
                  ? 'Deducted from deposit'
                  : 'Paid separately'}
              </p>
              <p>{getFeeModelDescription(feeConfig.model)}</p>
              <p>
                Actual Airtel Money tariffs are not fixed by Pocket5 and will be
                queried from the approved payment provider in production.
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Step 2: Review & Confirm */}
      {step === 'confirm' && selectedGoal && (
        <div className="max-w-xl bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0D5C46]">
              Confirm before sending simulated request
            </p>
            <h2 className="font-display text-2xl font-bold text-[#111816]">
              Review your Airtel Money deposit
            </h2>
          </div>

          <div className="border border-[#DCE3DF] rounded-lg divide-y divide-[#DCE3DF] text-sm">
            <div className="px-4 py-3 flex justify-between">
              <span className="text-[#54635D]">Mobile number</span>
              <span className="font-mono font-medium text-[#111816]">
                {user.phoneNumber}
              </span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-[#54635D]">Allocated goal</span>
              <span className="font-semibold text-[#111816]">
                {selectedGoal.name}
              </span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-[#54635D]">Amount available</span>
              <span className="font-mono tabular-nums text-[#111816]">
                {formatMwk(breakdown.availableAmountMwk)}
              </span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-[#54635D]">
                Illustrative fee (
                {feeConfig.model === 'deduct_from_deposit'
                  ? 'deducted'
                  : 'separate'}
                )
              </span>
              <span className="font-mono tabular-nums text-[#111816]">
                {formatMwk(breakdown.feeMwk)}
              </span>
            </div>
            <div className="px-4 py-3 flex justify-between bg-[#F7F8F7]">
              <span className="font-semibold text-[#111816]">
                Net amount credited to goal
              </span>
              <span className="font-mono tabular-nums font-bold text-[#0D5C46]">
                {formatMwk(breakdown.netDepositedMwk)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="flex-1 py-3 px-4 text-sm font-medium text-[#3D4A45] border border-[#DCE3DF] hover:bg-[#F7F8F7] rounded-lg cursor-pointer"
            >
              Edit amount
            </button>
            <button
              type="button"
              onClick={handleConfirmInitiate}
              className="flex-1 py-3 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
            >
              Send simulated Airtel Money prompt
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Pending State + Development-Only Simulated Callback Controls */}
      {step === 'pending' && activeSession && (
        <div className="max-w-xl bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3.5">
            <span className="w-11 h-11 rounded-lg bg-[#FEF3C7] text-[#B45309] inline-flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#54635D]">
                Ref: {activeSession.transaction.reference} · Provider:{' '}
                {activeSession.transaction.providerReference}
              </p>
              <h2 className="font-display text-xl font-bold text-[#111816]">
                Waiting for payment confirmation (Pending)
              </h2>
              <p className="text-sm text-[#3D4A45]">
                {activeSession.promptSummary}
              </p>
            </div>
          </div>

          <div className="bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg p-4 space-y-3">
            <p className="text-xs font-semibold text-[#111816]">
              Development-Only Simulation Controls
            </p>
            <p className="text-xs text-[#54635D] leading-relaxed">
              While status is <strong>Pending</strong>, your demo balance and goal
              totals do not change. In production, funds are only credited after
              signed Airtel Money confirmation and partner bank reconciliation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleSimulateOutcome('successful')}
                className="py-2.5 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                Simulate Payment Success
              </button>
              <button
                type="button"
                onClick={() => handleSimulateOutcome('failed')}
                className="py-2.5 px-4 text-sm font-semibold text-[#B91C1C] bg-white border border-[#FECACA] hover:bg-[#FEF2F2] rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <XCircle className="w-4 h-4" />
                Simulate Payment Failure
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Final Simulated Result */}
      {step === 'result' && activeSession && finalOutcome && (
        <div className="max-w-xl bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 space-y-6">
          {finalOutcome === 'successful' ? (
            <div className="space-y-3">
              <span className="w-11 h-11 rounded-lg bg-[#EFF3F1] text-[#0D5C46] inline-flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111816]">
                Simulated deposit successful
              </h2>
              <p className="text-sm text-[#3D4A45] leading-relaxed">
                {formatCompactMwk(activeSession.breakdown.netDepositedMwk)} has
                been added to your demo{' '}
                <strong className="text-[#111816]">
                  {activeSession.transaction.goalName}
                </strong>{' '}
                goal and recorded in transaction history (Ref:{' '}
                <span className="font-mono">
                  {activeSession.transaction.reference}
                </span>
                ).
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="w-11 h-11 rounded-lg bg-[#FEF2F2] text-[#B91C1C] inline-flex items-center justify-center">
                <XCircle className="w-6 h-6" />
              </span>
              <h2 className="font-display text-2xl font-bold text-[#111816]">
                Simulated deposit failed
              </h2>
              <p className="text-sm text-[#3D4A45] leading-relaxed">
                The simulated Airtel Money prompt was declined or timed out. Your
                demo balance was not changed, and the failed attempt is logged
                under reference{' '}
                <span className="font-mono">
                  {activeSession.transaction.reference}
                </span>
                .
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleResetFlow}
              className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
            >
              Make another simulated deposit
            </button>
            <button
              type="button"
              onClick={onGoToTransactions}
              className="flex-1 py-2.5 px-4 text-sm font-medium text-[#111816] border border-[#DCE3DF] hover:bg-[#F7F8F7] rounded-lg cursor-pointer"
            >
              View transaction history
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
