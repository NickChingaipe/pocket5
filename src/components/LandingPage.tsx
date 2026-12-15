import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Menu,
  Shield,
  Smartphone,
  Target,
  Wallet,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { GoalIcon } from './GoalIcon';

interface LandingPageProps {
  onCreateAccount: () => void;
  onSignIn: () => void;
  onTryDemo: () => void;
}

type LegalModalTopic = 'about' | 'contact' | 'privacy' | 'terms' | null;

const MEANINGFUL_GOALS = [
  {
    name: 'School Fees',
    note: 'Prepare term by term from daily earnings',
    iconKey: 'graduation' as const,
  },
  {
    name: 'Emergency Fund',
    note: 'A calm cushion for unexpected family needs',
    iconKey: 'shield' as const,
  },
  {
    name: 'Business Equipment',
    note: 'Save toward stock, a sewing machine, or tools',
    iconKey: 'briefcase' as const,
  },
  {
    name: 'New Sofa',
    note: 'Upgrade your home without borrowing on credit',
    iconKey: 'sofa' as const,
  },
  {
    name: 'New Phone',
    note: 'Put aside spare change until you are ready',
    iconKey: 'smartphone' as const,
  },
  {
    name: 'Car or Transport',
    note: 'Steady progress at your own pace',
    iconKey: 'car' as const,
  },
  {
    name: 'Wedding or Family',
    note: 'Prepare for family milestones without pressure',
    iconKey: 'heart' as const,
  },
  {
    name: 'Holiday',
    note: 'Plan ahead for travel or time together',
    iconKey: 'plane' as const,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onCreateAccount,
  onSignIn,
  onTryDemo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalTopic>(null);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111816]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E6ECE8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5C46] rounded-md"
          >
            <BrandMark />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3D4A45]"
          >
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="hover:text-[#111816] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How it works
            </a>
            <a
              href="#why-pocket5"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('why-pocket5');
              }}
              className="hover:text-[#111816] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Why Pocket5
            </a>
            <button
              type="button"
              onClick={onSignIn}
              className="hover:text-[#111816] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign in
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onCreateAccount}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C46]"
            >
              Create account
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E6ECE8] bg-white text-[#111816] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E6ECE8] bg-white px-4 py-4 space-y-3">
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="block py-2 text-base font-medium text-[#111816]"
            >
              How it works
            </a>
            <a
              href="#why-pocket5"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('why-pocket5');
              }}
              className="block py-2 text-base font-medium text-[#111816]"
            >
              Why Pocket5
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSignIn();
              }}
              className="block w-full text-left py-2 text-base font-medium text-[#111816]"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onCreateAccount();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0D5C46] rounded-lg"
            >
              Create account
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* Clean, Fresh Hero Section */}
        <section className="bg-[#F6F9F7]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-sm font-medium text-[#0D5C46]">
                  Save what you can. Build towards what matters.
                </p>

                <h1
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#111816] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  You don&apos;t need a lot to start saving.
                </h1>

                <p className="text-base sm:text-lg text-[#45544E] leading-relaxed max-w-xl">
                  Whether you earn every day, every week or whenever an
                  opportunity comes, Pocket5 helps you keep a little aside for
                  the things that matter.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onCreateAccount}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D5C46]"
                  >
                    Create your account
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#111816] bg-white border border-[#DCE3DF] hover:bg-[#EFF3F1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    See how it works
                  </button>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#54635D]">
                  <span>No monthly commitment</span>
                  <span aria-hidden="true">·</span>
                  <span>Start with any amount</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onTryDemo}
                    className="font-medium text-[#0D5C46] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Explore demo account
                  </button>
                </div>
              </div>

              {/* Fresh Human Hero Visual + Simple Everyday Goal Card */}
              <div className="lg:col-span-6">
                <div className="bg-white rounded-2xl border border-[#E2EAE5] overflow-hidden shadow-[0_12px_36px_rgb(13,92,70,0.06)]">
                  <img
                    src="/src/assets/images/malawi_vendor_portrait_1797322416749.jpg"
                    alt="Malawian small business owner saving from her daily earnings"
                    referrerPolicy="no-referrer"
                    className="w-full h-64 sm:h-80 object-cover object-top"
                  />
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#54635D]">
                          Example savings goal
                        </p>
                        <p className="font-display text-lg font-bold text-[#111816]">
                          School Fees
                        </p>
                      </div>
                      <p className="font-mono tabular-nums text-sm font-semibold text-[#0D5C46]">
                        MK 43,500 saved
                      </p>
                    </div>

                    <div className="h-2 bg-[#EAF1ED] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D5C46] rounded-full"
                        style={{ width: '51%' }}
                      />
                    </div>

                    <p className="text-sm text-[#45544E] leading-relaxed">
                      Today I have MK 2,000. After the Airtel Money transaction
                      fee, I can deposit MK 1,950 — that&apos;s MK 1,950 closer
                      to my goal.
                    </p>
                    <p className="text-xs text-[#6B7A74]">
                      Mobile money fees vary by transaction and are always shown
                      clearly before you confirm.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Saving starts with what you have */}
        <section id="why-pocket5" className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl space-y-4 mb-12">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111816]"
                style={{ textWrap: 'balance' }}
              >
                Saving starts with what you have.
              </h2>
              <p className="text-base sm:text-lg text-[#45544E] leading-relaxed">
                Many hardworking people earn money every day, yet struggle to
                hold onto it when daily spending mixes with future plans. You do
                not need a large starting balance to begin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#F6F9F7] space-y-2.5">
                <p className="font-display text-xl font-bold text-[#0D5C46]">
                  MK 500 today
                </p>
                <p className="text-sm text-[#45544E] leading-relaxed">
                  Keep a small portion from today&apos;s sales or piecework
                  before it gets spent on small errands.
                </p>
              </div>
              <div className="p-6 sm:p-7 rounded-2xl bg-[#F6F9F7] space-y-2.5">
                <p className="font-display text-xl font-bold text-[#0D5C46]">
                  Nothing on quiet weeks
                </p>
                <p className="text-sm text-[#45544E] leading-relaxed">
                  Skip a week whenever business is slow or family needs come
                  first. There are no penalties.
                </p>
              </div>
              <div className="p-6 sm:p-7 rounded-2xl bg-[#F6F9F7] space-y-2.5">
                <p className="font-display text-xl font-bold text-[#0D5C46]">
                  MK 10,000 when work is good
                </p>
                <p className="text-sm text-[#45544E] leading-relaxed">
                  Put a little more aside when you have a strong week. Little by
                  little, it adds up.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Save towards something meaningful */}
        <section className="py-16 sm:py-24 bg-[#F6F9F7] border-y border-[#E6ECE8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="max-w-2xl space-y-4">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111816]"
                style={{ textWrap: 'balance' }}
              >
                Save towards something meaningful.
              </h2>
              <p className="text-base sm:text-lg text-[#45544E] leading-relaxed">
                Your earnings may be unpredictable. Your goals don&apos;t have to
                be. Start with one goal, or organize up to five at a time.
              </p>
            </div>

            {/* Warm Photo Stories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#E2EAE5] overflow-hidden flex flex-col">
                <img
                  src="/src/assets/images/school_education_goal_1797322417357.jpg"
                  alt="School exercise books and backpack representing education savings"
                  referrerPolicy="no-referrer"
                  className="w-full h-60 object-cover"
                />
                <div className="p-6 space-y-2">
                  <h3 className="font-display text-xl font-bold text-[#111816]">
                    School fees and family peace of mind
                  </h3>
                  <p className="text-sm text-[#45544E] leading-relaxed">
                    Set aside small amounts through the term so school fees,
                    uniforms, or unexpected family needs are easier to meet.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E2EAE5] overflow-hidden flex flex-col">
                <img
                  src="/src/assets/images/small_business_tailor_1797322417727.jpg"
                  alt="Malawian tailor workshop representing small business equipment goals"
                  referrerPolicy="no-referrer"
                  className="w-full h-60 object-cover"
                />
                <div className="p-6 space-y-2">
                  <h3 className="font-display text-xl font-bold text-[#111816]">
                    Tools, stock, and home upgrades
                  </h3>
                  <p className="text-sm text-[#45544E] leading-relaxed">
                    Gradually build toward extra stock, business equipment, a
                    new sofa, or a reliable phone at your own pace.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Goal Examples Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MEANINGFUL_GOALS.map((goal) => (
                <div
                  key={goal.name}
                  className="bg-white border border-[#E2EAE5] rounded-xl p-5 space-y-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#EAF1ED] text-[#0D5C46] inline-flex items-center justify-center">
                    <GoalIcon iconKey={goal.iconKey} className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-base text-[#111816]">
                      {goal.name}
                    </h3>
                    <p className="text-sm text-[#54635D] mt-1 leading-relaxed">
                      {goal.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3 & 4: Irregular Income & Knowing Where Savings Go */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111816]"
                style={{ textWrap: 'balance' }}
              >
                Your income doesn&apos;t have to be regular.
              </h2>
              <p className="text-base text-[#45544E] leading-relaxed">
                Traditional savings plans often expect the same fixed deposit
                every month. Pocket5 does not. Save whenever money comes in,
                and keep a clear picture of what belongs to each goal.
              </p>

              <ul className="space-y-3 pt-1 text-sm sm:text-base text-[#3D4A45]">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#EAF1ED] text-[#0D5C46] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>No compulsory monthly deposits or minimum balance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#EAF1ED] text-[#0D5C46] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    Pure goal-based saving — not loans, investments, or crypto
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#EAF1ED] text-[#0D5C46] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    Withdraw when you need to, with no Pocket5 early-withdrawal
                    penalties
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#F6F9F7] border border-[#E2EAE5] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-[#111816]">
                  Know where your savings are going.
                </h3>
                <p className="text-sm sm:text-base text-[#45544E] leading-relaxed">
                  Divide your savings between separate goals so school money and
                  business money never get mixed up.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: 'School Fees',
                    saved: 'MK 43,500',
                    target: 'MK 85,000',
                    pct: 51,
                  },
                  {
                    label: 'Emergency Fund',
                    saved: 'MK 18,450',
                    target: 'MK 50,000',
                    pct: 37,
                  },
                  {
                    label: 'Business Equipment',
                    saved: 'MK 31,000',
                    target: 'MK 120,000',
                    pct: 26,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-[#E2EAE5] rounded-xl p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-[#111816]">
                        {item.label}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#45544E]">
                        {item.saved} of {item.target}
                      </span>
                    </div>
                    <div className="h-2 bg-[#EAF1ED] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D5C46] rounded-full"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: How Pocket5 works */}
        <section
          id="how-it-works"
          className="py-16 sm:py-24 bg-[#F6F9F7] border-t border-[#E6ECE8]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="max-w-2xl space-y-3">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111816]"
                style={{ textWrap: 'balance' }}
              >
                How Pocket5 works
              </h2>
              <p className="text-base text-[#45544E]">
                Four simple steps to start keeping what you earn.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  step: '1',
                  title: 'Create an account',
                  body: 'Sign up with your name and Malawi (+265) phone number in a couple of minutes.',
                  icon: Wallet,
                },
                {
                  step: '2',
                  title: 'Set your savings goals',
                  body: 'Start with one goal or up to five — like school fees, a new sofa, or business stock.',
                  icon: Target,
                },
                {
                  step: '3',
                  title: 'Deposit what you can',
                  body: 'Add money through Airtel Money whenever you earn, with fees shown clearly before you confirm.',
                  icon: Smartphone,
                },
                {
                  step: '4',
                  title: 'Watch your progress',
                  body: 'See each contribution bring you closer, and stay in control of your savings.',
                  icon: Shield,
                },
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white border border-[#E2EAE5] rounded-2xl p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-lg bg-[#EAF1ED] text-[#0D5C46] font-display font-bold text-base inline-flex items-center justify-center">
                        {item.step}
                      </span>
                      <IconComp className="w-5 h-5 text-[#6B7A74]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#111816]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#45544E] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Final Create Account Call to Action */}
        <section className="bg-[#0D5C46] text-white py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Keep a little today for something meaningful tomorrow.
            </h2>
            <p className="text-base sm:text-lg text-[#D7ECE4] leading-relaxed">
              Every contribution counts. Create your Pocket5 account and start
              with your first goal today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onCreateAccount}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold bg-white text-[#0D5C46] hover:bg-[#EFF3F1] rounded-lg transition-colors cursor-pointer"
              >
                Create account
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onTryDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                Try demo dashboard
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="bg-white border-t border-[#E6ECE8] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <BrandMark />
              <p className="text-sm text-[#54635D]">
                Pocket5 Technologies (Malawi) · Area 3, Lilongwe · pocket5.io
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#3D4A45]">
              <button
                type="button"
                onClick={() => setLegalModal('about')}
                className="hover:text-[#111816] hover:underline underline-offset-4 cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('contact')}
                className="hover:text-[#111816] hover:underline underline-offset-4 cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#111816] hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#111816] hover:underline underline-offset-4 cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>

          <div className="border-t border-[#E6ECE8] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#54635D]">
            <p>
              Pocket5 helps people save toward personal goals. It does not offer
              investments, loans, interest, or cryptocurrency, and does not
              claim banking licences in this prototype.
            </p>
            <p className="whitespace-nowrap">
              © {new Date().getFullYear()} Pocket5 · Malawi
            </p>
          </div>
        </div>
      </footer>

      {/* Footer Info Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111816]/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E2EAE5] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E6ECE8] pb-3">
              <h3 className="font-display text-xl font-bold text-[#111816]">
                {legalModal === 'about' && 'About Pocket5'}
                {legalModal === 'contact' && 'Contact Pocket5'}
                {legalModal === 'privacy' && 'Privacy Policy'}
                {legalModal === 'terms' && 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg hover:bg-[#F6F9F7] inline-flex items-center justify-center text-[#3D4A45] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-sm text-[#45544E] space-y-3 leading-relaxed">
              {legalModal === 'about' && (
                <>
                  <p>
                    Pocket5 (pocket5.io) is designed in Malawi to help market
                    vendors, self-employed workers, freelancers, and families
                    save small amounts whenever money comes in.
                  </p>
                  <p>
                    In a live deployment, customer funds are intended to be held
                    in customer-owned accounts with a licensed partner bank
                    while Pocket5 powers the goal-tracking experience.
                  </p>
                </>
              )}
              {legalModal === 'contact' && (
                <>
                  <p>
                    <strong className="text-[#111816]">Company:</strong> Pocket5
                    Technologies (Malawi)
                  </p>
                  <p>
                    <strong className="text-[#111816]">Address:</strong> Area 3,
                    Lilongwe, Malawi
                  </p>
                  <p>
                    <strong className="text-[#111816]">Email:</strong>{' '}
                    support@pocket5.io
                  </p>
                  <p>
                    <strong className="text-[#111816]">Hours:</strong> Monday –
                    Saturday, 08:00 – 17:00 CAT
                  </p>
                </>
              )}
              {legalModal === 'privacy' && (
                <>
                  <p>
                    In this preview, your account details, onboarding choices,
                    goals, and demo transactions are stored locally in your
                    browser so your progress stays saved when you refresh.
                  </p>
                  <p>
                    No real banking credentials or mobile money PINs are
                    collected or stored.
                  </p>
                </>
              )}
              {legalModal === 'terms' && (
                <>
                  <p>
                    1. Pocket5 has no compulsory monthly deposits and no minimum
                    savings balance.
                  </p>
                  <p>
                    2. Pocket5 does not promise financial returns, interest, or
                    investment yields.
                  </p>
                  <p>
                    3. You stay in control of your savings and can request
                    withdrawals subject to partner bank verification and
                    disclosed channel fees, with no Pocket5 penalties.
                  </p>
                </>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0D5C46] rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
