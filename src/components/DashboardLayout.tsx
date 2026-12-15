import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  HelpCircle,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Menu,
  Settings,
  Target,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { DashboardTab, UserProfile } from '../types/pocket5';

interface DashboardLayoutProps {
  user: UserProfile;
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: DashboardTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'goals', label: 'My Goals', icon: Target },
  { id: 'deposit', label: 'Deposit', icon: ArrowDownLeft },
  { id: 'transactions', label: 'Transactions', icon: ListOrdered },
  { id: 'withdraw', label: 'Withdraw', icon: ArrowUpRight },
  { id: 'profile', label: 'Profile & Settings', icon: Settings },
  { id: 'support', label: 'Help & Support', icon: HelpCircle },
];

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  user,
  activeTab,
  onSelectTab,
  onSignOut,
  children,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const handleNavClick = (tab: DashboardTab) => {
    setMobileNavOpen(false);
    onSelectTab(tab);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-[#111816] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#DCE3DF]">
        <div className="h-16 px-6 flex items-center border-b border-[#DCE3DF]">
          <BrandMark />
        </div>

        <nav
          aria-label="Dashboard Navigation"
          className="flex-1 px-3 py-5 space-y-1 overflow-y-auto"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0D5C46] text-white'
                    : 'text-[#3D4A45] hover:bg-[#EFF3F1] hover:text-[#111816]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#DCE3DF] space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#EFF3F1] text-[#0D5C46] font-display font-bold text-sm inline-flex items-center justify-center shrink-0">
              {initials || 'P5'}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#111816] truncate">
                {user.fullName}
              </p>
              <p className="text-xs font-mono text-[#54635D] truncate">
                {user.phoneNumber}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#3D4A45] hover:text-[#111816] hover:bg-[#EFF3F1] rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar (Compact <= 15% viewport height) */}
      <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-[#DCE3DF] px-4 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-2 rounded-lg inline-flex items-center justify-center text-[#111816] hover:bg-[#EFF3F1] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandMark />
        </div>

        <button
          type="button"
          onClick={() => handleNavClick('deposit')}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          Deposit Money
        </button>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#111816]/45"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col border-r border-[#DCE3DF] z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#DCE3DF]">
              <BrandMark />
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#3D4A45] hover:bg-[#EFF3F1]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0D5C46] text-white'
                        : 'text-[#3D4A45] hover:bg-[#EFF3F1]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#DCE3DF] space-y-3">
              <div>
                <p className="text-sm font-semibold text-[#111816]">
                  {user.fullName}
                </p>
                <p className="text-xs font-mono text-[#54635D]">
                  {user.phoneNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#3D4A45] hover:bg-[#EFF3F1] rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Quiet Prototype Notice Bar */}
        <div className="bg-[#EFF3F1] border-b border-[#DCE3DF] px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#3D4A45]">
          <span>
            Development prototype · Companion:{' '}
            <strong className="font-semibold text-[#111816]">
              {user.companionName || 'Pocket5'}
            </strong>{' '}
            · Balances shown are demo figures, not real held bank funds.
          </span>
          <button
            type="button"
            onClick={() => handleNavClick('support')}
            className="font-medium text-[#0D5C46] hover:underline whitespace-nowrap cursor-pointer"
          >
            How custody &amp; demo mode work
          </button>
        </div>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
