import {
  GoalAllocation,
  OnboardingResponses,
  PrototypeSessionState,
  SavingsGoal,
  TransactionRecord,
  UserProfile,
  WithdrawalRequest,
} from '../types/pocket5';
import { DEFAULT_ILLUSTRATIVE_FEE_CONFIG } from './feeCalculator';

const STORAGE_KEY = 'pocket5_proto_v1_state';
const CREDENTIALS_KEY = 'pocket5_proto_v1_accounts';

export const MAX_ACTIVE_GOALS = 5;

export interface StoredPrototypeAccount {
  id: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  passwordHashNote: string; // Prototype-only local credential token
  session: PrototypeSessionState;
}

function isoDaysAgo(days: number, hoursOffset = 10): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hoursOffset, 25, 0, 0);
  return date.toISOString();
}

export function normalizeMalawiPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('265')) {
    return `+${digits}`;
  }
  if (digits.startsWith('0')) {
    return `+265${digits.slice(1)}`;
  }
  return `+265${digits}`;
}

export function isValidMalawiPhone(raw: string): boolean {
  const normalized = normalizeMalawiPhone(raw);
  // +265 followed by 9 digits (e.g. +265991234567 or +265881234567)
  return /^\+265\d{9}$/.test(normalized);
}

/**
 * Generates realistic Malawian prototype demo data clearly separated from
 * any real financial ledger.
 */
export function createDemoAccountSession(): PrototypeSessionState {
  const demoUserId = 'demo_user_chisomo';
  const user: UserProfile = {
    id: demoUserId,
    fullName: 'Chisomo Banda',
    phoneNumber: '+265994218730',
    email: 'chisomo.demo@pocket5.io',
    companionName: 'Kamba',
    onboardingCompleted: true,
    isDemoAccount: true,
    createdAt: isoDaysAgo(28, 9),
  };

  const onboarding: OnboardingResponses = {
    userId: demoUserId,
    incomeSource: 'I sell products or goods.',
    incomeFrequency: 'Every day.',
    savingCategories: [
      'School fees or education',
      'Emergency or rainy-day fund',
      'Business growth or equipment',
    ],
    firstGoalTargetMwk: 85000,
    comfortableAmountRange: 'MK1,000–MK5,000.',
    companionName: 'Kamba',
    completedAt: isoDaysAgo(28, 9),
  };

  const goals: SavingsGoal[] = [
    {
      id: 'goal_school_fees',
      userId: demoUserId,
      name: 'School Fees',
      category: 'School fees or education',
      iconKey: 'graduation',
      targetAmountMwk: 85000,
      currentAmountMwk: 43500,
      createdAt: isoDaysAgo(27, 8),
      targetDate: '2027-01-10',
      isActive: true,
    },
    {
      id: 'goal_emergency',
      userId: demoUserId,
      name: 'Emergency Fund',
      category: 'Emergency or rainy-day fund',
      iconKey: 'shield',
      targetAmountMwk: 50000,
      currentAmountMwk: 18450,
      createdAt: isoDaysAgo(24, 14),
      isActive: true,
    },
    {
      id: 'goal_stall_stock',
      userId: demoUserId,
      name: 'Business Equipment',
      category: 'Business growth or equipment',
      iconKey: 'briefcase',
      targetAmountMwk: 120000,
      currentAmountMwk: 31000,
      createdAt: isoDaysAgo(16, 11),
      targetDate: '2027-03-01',
      isActive: true,
    },
  ];

  const transactions: TransactionRecord[] = [
    {
      id: 'tx_demo_1',
      reference: 'P5D-8K21M',
      userId: demoUserId,
      goalId: 'goal_school_fees',
      goalName: 'School Fees',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 2000,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 1950,
      status: 'successful',
      providerReference: 'SIM-AM-9012',
      note: 'Morning market sales',
      createdAt: isoDaysAgo(1, 16),
      updatedAt: isoDaysAgo(1, 16),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_2',
      reference: 'P5D-7R14P',
      userId: demoUserId,
      goalId: 'goal_emergency',
      goalName: 'Emergency Fund',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 1500,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 1450,
      status: 'successful',
      providerReference: 'SIM-AM-8841',
      createdAt: isoDaysAgo(3, 18),
      updatedAt: isoDaysAgo(3, 18),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_3',
      reference: 'P5D-6N02B',
      userId: demoUserId,
      goalId: 'goal_stall_stock',
      goalName: 'Business Equipment',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 10050,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 10000,
      status: 'successful',
      providerReference: 'SIM-AM-7730',
      note: 'Weekend profit',
      createdAt: isoDaysAgo(6, 12),
      updatedAt: isoDaysAgo(6, 12),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_4',
      reference: 'P5D-5C90Q',
      userId: demoUserId,
      goalId: 'goal_school_fees',
      goalName: 'School Fees',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 3000,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 0,
      status: 'failed',
      providerReference: 'SIM-AM-6421',
      note: 'Simulated timeout before PIN confirmation',
      createdAt: isoDaysAgo(9, 15),
      updatedAt: isoDaysAgo(9, 15),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_5',
      reference: 'P5D-4T33W',
      userId: demoUserId,
      goalId: 'goal_emergency',
      goalName: 'Emergency Fund',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 5000,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 4950,
      status: 'reversed',
      providerReference: 'SIM-AM-5190',
      note: 'Prototype reversal record',
      createdAt: isoDaysAgo(14, 10),
      updatedAt: isoDaysAgo(14, 11),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_6',
      reference: 'P5D-3L18K',
      userId: demoUserId,
      goalId: 'goal_school_fees',
      goalName: 'School Fees',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 41600,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 41550,
      status: 'successful',
      providerReference: 'SIM-AM-4022',
      note: 'Accumulated weekly deposits',
      createdAt: isoDaysAgo(20, 9),
      updatedAt: isoDaysAgo(20, 9),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_7',
      reference: 'P5D-2M44X',
      userId: demoUserId,
      goalId: 'goal_stall_stock',
      goalName: 'Business Equipment',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 21050,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 21000,
      status: 'successful',
      providerReference: 'SIM-AM-3101',
      createdAt: isoDaysAgo(22, 17),
      updatedAt: isoDaysAgo(22, 17),
      isSimulatedPrototype: true,
    },
    {
      id: 'tx_demo_8',
      reference: 'P5D-1Z08V',
      userId: demoUserId,
      goalId: 'goal_emergency',
      goalName: 'Emergency Fund',
      type: 'deposit',
      channel: 'airtel_money',
      grossAmountMwk: 17050,
      feeMwk: 50,
      feeModel: 'deduct_from_deposit',
      netCreditedMwk: 17000,
      status: 'successful',
      providerReference: 'SIM-AM-1820',
      createdAt: isoDaysAgo(24, 14),
      updatedAt: isoDaysAgo(24, 14),
      isSimulatedPrototype: true,
    },
  ];

  const allocations: GoalAllocation[] = transactions
    .filter((tx) => tx.status === 'successful' && tx.type === 'deposit')
    .map((tx, idx) => ({
      id: `alloc_demo_${idx + 1}`,
      userId: demoUserId,
      goalId: tx.goalId,
      transactionId: tx.id,
      amountMwk: tx.netCreditedMwk,
      allocatedAt: tx.createdAt,
    }));

  const withdrawalRequests: WithdrawalRequest[] = [];

  return {
    user,
    onboarding,
    goals,
    allocations,
    transactions,
    withdrawalRequests,
    feeConfig: { ...DEFAULT_ILLUSTRATIVE_FEE_CONFIG },
  };
}

export function createEmptySessionForUser(user: UserProfile): PrototypeSessionState {
  return {
    user,
    onboarding: null,
    goals: [],
    allocations: [],
    transactions: [],
    withdrawalRequests: [],
    feeConfig: { ...DEFAULT_ILLUSTRATIVE_FEE_CONFIG },
  };
}

export const StorageService = {
  loadActiveSession(): PrototypeSessionState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PrototypeSessionState;
      if (!parsed || !parsed.user) return null;
      return {
        ...parsed,
        feeConfig: parsed.feeConfig ?? { ...DEFAULT_ILLUSTRATIVE_FEE_CONFIG },
        goals: Array.isArray(parsed.goals) ? parsed.goals : [],
        allocations: Array.isArray(parsed.allocations) ? parsed.allocations : [],
        transactions: Array.isArray(parsed.transactions)
          ? parsed.transactions
          : [],
        withdrawalRequests: Array.isArray(parsed.withdrawalRequests)
          ? parsed.withdrawalRequests
          : [],
      };
    } catch {
      return null;
    }
  },

  saveActiveSession(session: PrototypeSessionState | null): void {
    try {
      if (!session) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      if (session.user) {
        this.upsertAccountRecord(session);
      }
    } catch {
      // Ignore storage quota issues gracefully in prototype
    }
  },

  loadAccounts(): StoredPrototypeAccount[] {
    try {
      const raw = localStorage.getItem(CREDENTIALS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  registerAccount(params: {
    fullName: string;
    phoneNumber: string;
    email?: string;
    password: string;
  }): PrototypeSessionState {
    const normalizedPhone = normalizeMalawiPhone(params.phoneNumber);
    const user: UserProfile = {
      id: `user_${Date.now()}`,
      fullName: params.fullName.trim(),
      phoneNumber: normalizedPhone,
      email: params.email?.trim() || undefined,
      companionName: 'Pocket5',
      onboardingCompleted: false,
      isDemoAccount: false,
      createdAt: new Date().toISOString(),
    };
    const session = createEmptySessionForUser(user);
    const accounts = this.loadAccounts().filter(
      (a) => a.phoneNumber !== normalizedPhone
    );
    accounts.push({
      id: user.id,
      fullName: user.fullName,
      phoneNumber: normalizedPhone,
      email: user.email,
      passwordHashNote: btoa(params.password), // Prototype-only client check
      session,
    });
    localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(accounts));
    this.saveActiveSession(session);
    return session;
  },

  signIn(identifier: string, password: string): PrototypeSessionState | null {
    const trimmed = identifier.trim();
    const normalizedPhone = normalizeMalawiPhone(trimmed);
    const accounts = this.loadAccounts();
    const matched = accounts.find(
      (acc) =>
        (acc.phoneNumber === normalizedPhone ||
          (acc.email && acc.email.toLowerCase() === trimmed.toLowerCase())) &&
        acc.passwordHashNote === btoa(password)
    );
    if (!matched) return null;
    this.saveActiveSession(matched.session);
    return matched.session;
  },

  upsertAccountRecord(session: PrototypeSessionState): void {
    if (!session.user) return;
    const accounts = this.loadAccounts();
    const idx = accounts.findIndex((a) => a.id === session.user!.id);
    if (idx >= 0) {
      accounts[idx] = {
        ...accounts[idx],
        fullName: session.user.fullName,
        phoneNumber: session.user.phoneNumber,
        email: session.user.email,
        session,
      };
      localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(accounts));
    }
  },

  enterDemoSession(): PrototypeSessionState {
    const demo = createDemoAccountSession();
    this.saveActiveSession(demo);
    return demo;
  },

  signOut(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
