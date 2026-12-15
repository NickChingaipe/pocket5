/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AuthView } from './components/AuthView';
import { DashboardLayout } from './components/DashboardLayout';
import { DepositView } from './components/DepositView';
import { GoalsView } from './components/GoalsView';
import { HelpSupportView } from './components/HelpSupportView';
import { LandingPage } from './components/LandingPage';
import { OnboardingFlow } from './components/OnboardingFlow';
import { OverviewView } from './components/OverviewView';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { TransactionsView } from './components/TransactionsView';
import { WithdrawalView } from './components/WithdrawalView';
import { PaymentService } from './services/paymentService';
import { MAX_ACTIVE_GOALS, StorageService } from './services/storageService';
import {
  AppView,
  DashboardTab,
  FeeScheduleConfig,
  OnboardingResponses,
  PrototypeSessionState,
  SavingsGoal,
  TransactionRecord,
  UserProfile,
  WithdrawalRequest,
} from './types/pocket5';

export default function App() {
  const [session, setSession] = useState<PrototypeSessionState | null>(() =>
    StorageService.loadActiveSession()
  );

  const [view, setView] = useState<AppView>(() => {
    const existing = StorageService.loadActiveSession();
    if (!existing?.user) return 'landing';
    return existing.user.onboardingCompleted ? 'dashboard' : 'onboarding';
  });

  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('overview');
  const [depositGoalId, setDepositGoalId] = useState<string | null>(null);
  const [triggerCreateGoalModal, setTriggerCreateGoalModal] = useState(false);

  // Persist session changes automatically so refresh never loses prototype data
  useEffect(() => {
    StorageService.saveActiveSession(session);
  }, [session]);

  const handleAuthenticated = (nextSession: PrototypeSessionState) => {
    setSession(nextSession);
    setDashboardTab('overview');
    if (nextSession.user?.onboardingCompleted) {
      setView('dashboard');
    } else {
      setView('onboarding');
    }
  };

  const handleTryDemo = () => {
    const demo = StorageService.enterDemoSession();
    setSession(demo);
    setDashboardTab('overview');
    setView('dashboard');
  };

  const handleCompleteOnboarding = (
    responses: OnboardingResponses,
    initialGoal: SavingsGoal | null
  ) => {
    setSession((prev) => {
      if (!prev?.user) return prev;
      return {
        ...prev,
        user: {
          ...prev.user,
          companionName: responses.companionName || prev.user.companionName,
          onboardingCompleted: true,
        },
        onboarding: responses,
        goals: initialGoal ? [initialGoal, ...prev.goals] : prev.goals,
      };
    });
    setDashboardTab('overview');
    setView('dashboard');
  };

  const handleSignOut = () => {
    StorageService.signOut();
    setSession(null);
    setDepositGoalId(null);
    setView('landing');
  };

  const handleSaveGoal = (goal: SavingsGoal) => {
    setSession((prev) => {
      if (!prev) return prev;
      const exists = prev.goals.some((g) => g.id === goal.id);
      if (exists) {
        return {
          ...prev,
          goals: prev.goals.map((g) => (g.id === goal.id ? goal : g)),
        };
      }
      const activeCount = prev.goals.filter((g) => g.isActive).length;
      if (activeCount >= MAX_ACTIVE_GOALS) return prev;
      return {
        ...prev,
        goals: [goal, ...prev.goals],
      };
    });
  };

  const handleDeleteGoal = (goalId: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        goals: prev.goals.filter((g) => g.id !== goalId),
      };
    });
  };

  const handleStartDepositToGoal = (goalId: string) => {
    setDepositGoalId(goalId);
    setDashboardTab('deposit');
  };

  const handleOpenCreateGoal = () => {
    setDashboardTab('goals');
    setTriggerCreateGoalModal(true);
  };

  const handleCreatePendingTransaction = (tx: TransactionRecord) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        transactions: [tx, ...prev.transactions],
      };
    });
  };

  const handleResolvePendingTransaction = (
    txId: string,
    outcome: 'successful' | 'failed'
  ) => {
    setSession((prev) => {
      if (!prev) return prev;
      const targetTx = prev.transactions.find((t) => t.id === txId);
      if (!targetTx || targetTx.status !== 'pending') return prev;

      const updatedTx =
        outcome === 'successful'
          ? PaymentService.resolveSimulatedSuccess(targetTx)
          : PaymentService.resolveSimulatedFailure(targetTx);

      const updatedTransactions = prev.transactions.map((t) =>
        t.id === txId ? updatedTx : t
      );

      if (outcome !== 'successful') {
        return {
          ...prev,
          transactions: updatedTransactions,
        };
      }

      const updatedGoals = prev.goals.map((g) =>
        g.id === updatedTx.goalId
          ? {
              ...g,
              currentAmountMwk: g.currentAmountMwk + updatedTx.netCreditedMwk,
            }
          : g
      );

      const newAllocation = {
        id: `alloc_${Date.now()}`,
        userId: updatedTx.userId,
        goalId: updatedTx.goalId,
        transactionId: updatedTx.id,
        amountMwk: updatedTx.netCreditedMwk,
        allocatedAt: updatedTx.updatedAt,
      };

      return {
        ...prev,
        goals: updatedGoals,
        transactions: updatedTransactions,
        allocations: [newAllocation, ...prev.allocations],
      };
    });
  };

  const handleSubmitPrototypeWithdrawal = (request: WithdrawalRequest) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        withdrawalRequests: [request, ...prev.withdrawalRequests],
      };
    });
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setSession((prev) => {
      if (!prev?.user) return prev;
      return {
        ...prev,
        user: {
          ...prev.user,
          ...updated,
        },
      };
    });
  };

  const handleUpdateFeeConfig = (updated: FeeScheduleConfig) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        feeConfig: updated,
      };
    });
  };

  // Enforce strict onboarding completion gate before dashboard access
  if (view === 'dashboard' && (!session?.user || !session.user.onboardingCompleted)) {
    if (session?.user && !session.user.onboardingCompleted) {
      return (
        <OnboardingFlow
          user={session.user}
          onComplete={handleCompleteOnboarding}
          onSignOut={handleSignOut}
        />
      );
    }
    return (
      <LandingPage
        onCreateAccount={() => setView('register')}
        onSignIn={() => setView('signin')}
        onTryDemo={handleTryDemo}
      />
    );
  }

  if (view === 'landing') {
    return (
      <LandingPage
        onCreateAccount={() => setView('register')}
        onSignIn={() => setView('signin')}
        onTryDemo={handleTryDemo}
      />
    );
  }

  if (view === 'register' || view === 'signin') {
    return (
      <AuthView
        mode={view}
        onSwitchMode={(nextMode) => setView(nextMode)}
        onBackToLanding={() => setView('landing')}
        onAuthenticated={handleAuthenticated}
        onTryDemo={handleTryDemo}
      />
    );
  }

  if (view === 'onboarding' && session?.user) {
    return (
      <OnboardingFlow
        user={session.user}
        onComplete={handleCompleteOnboarding}
        onSignOut={handleSignOut}
      />
    );
  }

  if (view === 'dashboard' && session?.user) {
    return (
      <DashboardLayout
        user={session.user}
        activeTab={dashboardTab}
        onSelectTab={(tab) => {
          if (tab !== 'deposit') setDepositGoalId(null);
          setDashboardTab(tab);
        }}
        onSignOut={handleSignOut}
      >
        {dashboardTab === 'overview' && (
          <OverviewView
            user={session.user}
            goals={session.goals}
            transactions={session.transactions}
            onNavigate={(tab) => setDashboardTab(tab)}
            onStartDepositToGoal={handleStartDepositToGoal}
            onOpenCreateGoal={handleOpenCreateGoal}
          />
        )}

        {dashboardTab === 'goals' && (
          <GoalsView
            userId={session.user.id}
            goals={session.goals}
            onSaveGoal={handleSaveGoal}
            onDeleteGoal={handleDeleteGoal}
            onStartDepositToGoal={handleStartDepositToGoal}
            externalCreateTrigger={triggerCreateGoalModal}
            onResetExternalCreateTrigger={() =>
              setTriggerCreateGoalModal(false)
            }
          />
        )}

        {dashboardTab === 'deposit' && (
          <DepositView
            user={session.user}
            goals={session.goals}
            preselectedGoalId={depositGoalId}
            feeConfig={session.feeConfig}
            onCreatePendingTransaction={handleCreatePendingTransaction}
            onResolvePendingTransaction={handleResolvePendingTransaction}
            onOpenCreateGoal={handleOpenCreateGoal}
            onGoToTransactions={() => setDashboardTab('transactions')}
            onGoToSettings={() => setDashboardTab('profile')}
          />
        )}

        {dashboardTab === 'transactions' && (
          <TransactionsView
            transactions={session.transactions}
            onSimulateResolvePending={handleResolvePendingTransaction}
          />
        )}

        {dashboardTab === 'withdraw' && (
          <WithdrawalView
            user={session.user}
            goals={session.goals}
            withdrawalRequests={session.withdrawalRequests}
            onSubmitPrototypeRequest={handleSubmitPrototypeWithdrawal}
          />
        )}

        {dashboardTab === 'profile' && (
          <ProfileSettingsView
            user={session.user}
            onboarding={session.onboarding}
            feeConfig={session.feeConfig}
            onUpdateProfile={handleUpdateProfile}
            onUpdateFeeConfig={handleUpdateFeeConfig}
            onResetToDemoData={handleTryDemo}
          />
        )}

        {dashboardTab === 'support' && <HelpSupportView />}
      </DashboardLayout>
    );
  }

  return (
    <LandingPage
      onCreateAccount={() => setView('register')}
      onSignIn={() => setView('signin')}
      onTryDemo={handleTryDemo}
    />
  );
}
