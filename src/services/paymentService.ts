import {
  FeeBreakdown,
  FeeScheduleConfig,
  PaymentChannel,
  SavingsGoal,
  TransactionRecord,
} from '../types/pocket5';
import { calculateIllustrativeFee } from './feeCalculator';

/**
 * Payment Integration Architecture Layer
 *
 * Production integration boundary:
 * - No payment secrets, API keys, merchant PINs, or private credentials
 *   exist in frontend code.
 * - In production, initiating a deposit calls a secure backend endpoint
 *   (e.g. Supabase Edge Function / Express API) which requests an Airtel Money
 *   collection prompt and stores a `pending` transaction.
 * - Confirmed deposits are ONLY credited after signed webhook / server-side
 *   confirmation from the trusted payment provider AND reconciliation with the
 *   licensed partner bank holding customer funds.
 */

export interface PaymentChannelDescriptor {
  id: PaymentChannel;
  name: string;
  subtitle: string;
  availability: 'prototype_active' | 'coming_soon';
  isPrimary: boolean;
}

export const PAYMENT_CHANNELS: PaymentChannelDescriptor[] = [
  {
    id: 'airtel_money',
    name: 'Airtel Money',
    subtitle: 'Primary mobile money deposit channel (Development prototype)',
    availability: 'prototype_active',
    isPrimary: true,
  },
  {
    id: 'tnm_mpamba',
    name: 'TNM Mpamba',
    subtitle: 'Planned mobile money integration',
    availability: 'coming_soon',
    isPrimary: false,
  },
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    subtitle: 'Planned direct bank transfer channel',
    availability: 'coming_soon',
    isPrimary: false,
  },
];

export interface DepositInitiationInput {
  userId: string;
  phoneNumber: string;
  goal: SavingsGoal;
  availableAmountMwk: number;
  channel: PaymentChannel;
  feeConfig: FeeScheduleConfig;
  note?: string;
}

export interface SimulatedPaymentSession {
  transaction: TransactionRecord;
  breakdown: FeeBreakdown;
  promptSummary: string;
}

function generateReference(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

export const PaymentService = {
  /**
   * Step 1: Create a PENDING simulated deposit transaction.
   * Balance and goal totals MUST NOT change while status is `pending`.
   */
  initiateSimulatedDeposit(
    input: DepositInitiationInput
  ): SimulatedPaymentSession {
    const breakdown = calculateIllustrativeFee(
      input.availableAmountMwk,
      input.feeConfig
    );
    const now = new Date().toISOString();
    const reference = generateReference('P5D');
    const providerReference = generateReference('SIM-AM');

    const transaction: TransactionRecord = {
      id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      reference,
      userId: input.userId,
      goalId: input.goal.id,
      goalName: input.goal.name,
      type: 'deposit',
      channel: input.channel,
      grossAmountMwk: breakdown.totalCustomerPaysMwk,
      feeMwk: breakdown.feeMwk,
      feeModel: breakdown.feeModel,
      netCreditedMwk: breakdown.netDepositedMwk,
      status: 'pending',
      providerReference,
      note: input.note?.trim() || undefined,
      createdAt: now,
      updatedAt: now,
      isSimulatedPrototype: true,
    };

    const promptSummary = `Development Prototype Prompt: Confirm ${input.channel === 'airtel_money' ? 'Airtel Money' : input.channel} payment of MK ${breakdown.totalCustomerPaysMwk.toLocaleString('en-MW')} from ${input.phoneNumber} toward "${input.goal.name}".`;

    return {
      transaction,
      breakdown,
      promptSummary,
    };
  },

  /**
   * Step 2a (Development-Only): Simulate provider & partner bank confirmation.
   */
  resolveSimulatedSuccess(transaction: TransactionRecord): TransactionRecord {
    return {
      ...transaction,
      status: 'successful',
      updatedAt: new Date().toISOString(),
    };
  },

  /**
   * Step 2b (Development-Only): Simulate declined PIN, insufficient funds, or timeout.
   */
  resolveSimulatedFailure(
    transaction: TransactionRecord,
    reason = 'Simulated provider decline or timeout'
  ): TransactionRecord {
    return {
      ...transaction,
      status: 'failed',
      note: transaction.note ? `${transaction.note} · ${reason}` : reason,
      updatedAt: new Date().toISOString(),
    };
  },
};
