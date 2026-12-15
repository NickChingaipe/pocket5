import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { formatMwk } from '../services/feeCalculator';
import {
  PaymentChannel,
  SavingsGoal,
  UserProfile,
  WithdrawalRequest,
} from '../types/pocket5';

interface WithdrawalViewProps {
  user: UserProfile;
  goals: SavingsGoal[];
  withdrawalRequests: WithdrawalRequest[];
  onSubmitPrototypeRequest: (request: WithdrawalRequest) => void;
}

export const WithdrawalView: React.FC<WithdrawalViewProps> = ({
  user,
  goals,
  withdrawalRequests,
  onSubmitPrototypeRequest,
}) => {
  const fundedGoals = goals.filter((g) => g.isActive && g.currentAmountMwk > 0);
  const [goalId, setGoalId] = useState<string>(fundedGoals[0]?.id || '');
  const [amountInput, setAmountInput] = useState<string>('');
  const [destinationChannel, setDestinationChannel] =
    useState<PaymentChannel>('airtel_money');
  const [destinationAccount, setDestinationAccount] = useState<string>(
    user.phoneNumber
  );
  const [reason, setReason] = useState<string>('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const selectedGoal = useMemo(
    () => fundedGoals.find((g) => g.id === goalId) || null,
    [fundedGoals, goalId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedNotice(null);

    if (!selectedGoal) {
      setError('Select a goal with available demo savings first.');
      return;
    }

    const amount = Math.round(Number(amountInput));
    if (!Number.isFinite(amount) || amount < 500) {
      setError('Enter an amount of at least MK 500.');
      return;
    }

    if (amount > selectedGoal.currentAmountMwk) {
      setError(
        `Amount exceeds your demo balance in "${selectedGoal.name}" (${formatMwk(
          selectedGoal.currentAmountMwk
        )}).`
      );
      return;
    }

    if (!destinationAccount.trim()) {
      setError('Please enter the destination phone number or bank account.');
      return;
    }

    if (!termsAccepted) {
      setError(
        'Please acknowledge the partner bank verification and disclosed charge notice.'
      );
      return;
    }

    const req: WithdrawalRequest = {
      id: `wd_${Date.now()}`,
      reference: `P5W-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      userId: user.id,
      goalId: selectedGoal.id,
      goalName: selectedGoal.name,
      amountMwk: amount,
      destinationChannel,
      destinationAccount: destinationAccount.trim(),
      reason: reason.trim() || undefined,
      status: 'prototype_submitted',
      bankTermsAccepted: true,
      createdAt: new Date().toISOString(),
      isSimulatedPrototype: true,
    };

    onSubmitPrototypeRequest(req);
    setAmountInput('');
    setReason('');
    setTermsAccepted(false);
    setSubmittedNotice(
      `Development Prototype Request ${req.reference} recorded for ${formatMwk(
        amount
      )} from "${selectedGoal.name}". No real money transfer has been executed in this prototype.`
    );
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-medium text-[#0D5C46]">
          Future bank integration preview · Development prototype
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
          Withdraw Savings
        </h1>
        <p className="text-sm text-[#3D4A45]">
          Your savings belong to you. You can request a withdrawal before reaching
          your goal target, with zero Pocket5 withdrawal penalties.
        </p>
      </div>

      <div className="bg-[#EFF3F1] border border-[#DCE3DF] rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#3D4A45]">
        <Info className="w-4 h-4 text-[#0D5C46] shrink-0 mt-0.5" />
        <p>
          <strong className="font-semibold text-[#111816]">
            Development-Only Withdrawal Interface:
          </strong>{' '}
          In a live deployment, withdrawals are processed from your customer-owned
          account held at the licensed partner bank, subject to bank terms,
          identity verification, limits, and disclosed transfer charges. This
          prototype logs your request without simulating an actual cash transfer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5"
        >
          {error && (
            <div className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {submittedNotice && (
            <div className="p-3.5 rounded-lg bg-[#EFF3F1] border border-[#0D5C46]/30 text-sm text-[#0D5C46] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submittedNotice}</span>
            </div>
          )}

          {fundedGoals.length === 0 ? (
            <div className="py-6 text-center space-y-2">
              <p className="text-sm font-semibold text-[#111816]">
                No demo balance available to request a withdrawal
              </p>
              <p className="text-xs text-[#54635D]">
                Complete a simulated deposit first to test requesting a withdrawal.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <label
                  htmlFor="wd-goal"
                  className="block text-sm font-semibold text-[#111816]"
                >
                  Select goal to withdraw from
                </label>
                <select
                  id="wd-goal"
                  value={goalId}
                  onChange={(e) => setGoalId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm font-medium text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                >
                  {fundedGoals.map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      {goal.name} (Available: {formatMwk(goal.currentAmountMwk)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wd-amount"
                  className="block text-sm font-semibold text-[#111816]"
                >
                  Amount to request (MWK)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-[#54635D]">
                    MK
                  </span>
                  <input
                    id="wd-amount"
                    type="number"
                    min={500}
                    max={selectedGoal?.currentAmountMwk || undefined}
                    step={100}
                    required
                    placeholder="e.g. 5000"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-base text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wd-channel"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Destination channel
                  </label>
                  <select
                    id="wd-channel"
                    value={destinationChannel}
                    onChange={(e) =>
                      setDestinationChannel(e.target.value as PaymentChannel)
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816]"
                  >
                    <option value="airtel_money">Airtel Money</option>
                    <option value="tnm_mpamba">TNM Mpamba (Planned)</option>
                    <option value="bank_transfer">Bank Account (Planned)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wd-account"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Destination number / account
                  </label>
                  <input
                    id="wd-account"
                    type="text"
                    required
                    value={destinationAccount}
                    onChange={(e) => setDestinationAccount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono text-sm text-[#111816]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wd-reason"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Reason <span className="text-[#54635D] font-normal">(optional)</span>
                </label>
                <input
                  id="wd-reason"
                  type="text"
                  maxLength={80}
                  placeholder="e.g. Paying school term balance"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3D4A45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-[#DCE3DF] text-[#0D5C46] focus:ring-[#0D5C46]"
                />
                <span>
                  I understand this is a development prototype request. Live
                  withdrawals require partner bank verification and disclosed
                  channel charges, with no Pocket5 penalty.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
              >
                Submit prototype withdrawal request
              </button>
            </>
          )}
        </form>

        {/* Principles & Logged Prototype Requests */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0D5C46]">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-display text-lg font-bold text-[#111816]">
                Withdrawal rules
              </h2>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#3D4A45] leading-relaxed">
              <li>• No platform-imposed early withdrawal penalties.</li>
              <li>
                • Withdraw before reaching your target if an urgent need arises.
              </li>
              <li>
                • Partner bank records remain authoritative for real settled
                balances.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-[#111816]">
              Prototype requests logged ({withdrawalRequests.length})
            </h3>
            {withdrawalRequests.length === 0 ? (
              <p className="text-xs text-[#54635D]">
                No prototype withdrawal requests submitted yet.
              </p>
            ) : (
              <div className="space-y-2.5">
                {withdrawalRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3 rounded-lg bg-[#F7F8F7] border border-[#DCE3DF] text-xs space-y-1"
                  >
                    <div className="flex justify-between font-semibold text-[#111816]">
                      <span>{req.goalName}</span>
                      <span className="font-mono tabular-nums">
                        {formatMwk(req.amountMwk)}
                      </span>
                    </div>
                    <p className="font-mono text-[#54635D]">
                      {req.reference} · Prototype only (no funds moved)
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
