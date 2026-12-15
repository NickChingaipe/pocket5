/**
 * Pocket5 Domain & Supabase-Ready Schema Types
 *
 * All prototype data in the client is strictly labeled and stored locally.
 * When connecting to a Supabase backend, each interface maps directly to its
 * corresponding Postgres table and Row-Level Security (RLS) policy.
 */

export type AppView =
  | 'landing'
  | 'register'
  | 'signin'
  | 'onboarding'
  | 'dashboard';

export type DashboardTab =
  | 'overview'
  | 'goals'
  | 'transactions'
  | 'deposit'
  | 'withdraw'
  | 'profile'
  | 'support';

export type PaymentChannel = 'airtel_money' | 'tnm_mpamba' | 'bank_transfer';

export type FeeModel = 'deduct_from_deposit' | 'paid_separately';

export type TransactionType = 'deposit' | 'withdrawal';

export type TransactionStatus = 'pending' | 'successful' | 'failed' | 'reversed';

export type GoalIconKey =
  | 'shield'
  | 'graduation'
  | 'sofa'
  | 'briefcase'
  | 'smartphone'
  | 'car'
  | 'home'
  | 'heart'
  | 'plane'
  | 'target';

/** Maps to future Supabase table: `public.profiles` */
export interface UserProfile {
  id: string;
  fullName: string;
  phoneNumber: string; // Formatted with +265
  email?: string;
  companionName: string;
  onboardingCompleted: boolean;
  isDemoAccount: boolean;
  createdAt: string;
}

/** Maps to future Supabase table: `public.onboarding_responses` */
export interface OnboardingResponses {
  userId: string;
  incomeSource: string;
  incomeFrequency: string;
  savingCategories: string[];
  firstGoalTargetMwk: number | null;
  comfortableAmountRange: string;
  companionName: string;
  completedAt: string;
}

/** Maps to future Supabase table: `public.savings_goals` (max 5 active per user) */
export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  category: string;
  iconKey: GoalIconKey;
  targetAmountMwk: number;
  currentAmountMwk: number;
  createdAt: string;
  targetDate?: string;
  isActive: boolean;
}

/** Maps to future Supabase table: `public.goal_allocations` */
export interface GoalAllocation {
  id: string;
  userId: string;
  goalId: string;
  transactionId: string;
  amountMwk: number;
  allocatedAt: string;
}

/** Configurable illustrative fee schedule (never hardcoded as official Airtel tariff) */
export interface FeeScheduleConfig {
  channel: PaymentChannel;
  model: FeeModel;
  flatFeeMwk: number;
  percentageFee: number; // e.g. 0.025 for 2.5%
  label: string;
  isIllustrativePrototype: true;
}

export interface FeeBreakdown {
  availableAmountMwk: number;
  feeMwk: number;
  netDepositedMwk: number;
  totalCustomerPaysMwk: number;
  feeModel: FeeModel;
  scheduleLabel: string;
}

/** Maps to future Supabase tables: `public.deposit_transactions` & `public.payment_provider_references` */
export interface TransactionRecord {
  id: string;
  reference: string;
  userId: string;
  goalId: string;
  goalName: string;
  type: TransactionType;
  channel: PaymentChannel;
  grossAmountMwk: number;
  feeMwk: number;
  feeModel: FeeModel;
  netCreditedMwk: number;
  status: TransactionStatus;
  providerReference: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
  isSimulatedPrototype: boolean;
}

/** Maps to future Supabase table: `public.withdrawal_requests` */
export interface WithdrawalRequest {
  id: string;
  reference: string;
  userId: string;
  goalId: string;
  goalName: string;
  amountMwk: number;
  destinationChannel: PaymentChannel;
  destinationAccount: string;
  reason?: string;
  status: 'prototype_submitted' | 'pending_bank_review';
  bankTermsAccepted: boolean;
  createdAt: string;
  isSimulatedPrototype: true;
}

export interface PrototypeSessionState {
  user: UserProfile | null;
  onboarding: OnboardingResponses | null;
  goals: SavingsGoal[];
  allocations: GoalAllocation[];
  transactions: TransactionRecord[];
  withdrawalRequests: WithdrawalRequest[];
  feeConfig: FeeScheduleConfig;
}
