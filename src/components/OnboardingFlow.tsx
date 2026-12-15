import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  GoalIconKey,
  OnboardingResponses,
  SavingsGoal,
  UserProfile,
} from '../types/pocket5';

interface OnboardingFlowProps {
  user: UserProfile;
  onComplete: (
    responses: OnboardingResponses,
    initialGoal: SavingsGoal | null
  ) => void;
  onSignOut: () => void;
}

const Q1_OPTIONS = [
  'I run a small business.',
  'I sell products or goods.',
  'I work for myself.',
  'I receive a salary.',
  'I do casual or piecework jobs.',
  'My income changes from time to time.',
  'Other.',
];

const Q2_OPTIONS = [
  'Every day.',
  'A few times a week.',
  'Once a week.',
  'Once or twice a month.',
  'It changes depending on opportunities.',
];

const Q3_OPTIONS: { label: string; iconKey: GoalIconKey; defaultTitle: string }[] = [
  { label: 'Emergency or rainy-day fund', iconKey: 'shield', defaultTitle: 'Emergency Fund' },
  { label: 'School fees or education', iconKey: 'graduation', defaultTitle: 'School Fees' },
  { label: 'Household items', iconKey: 'sofa', defaultTitle: 'Household Items' },
  { label: 'Business growth or equipment', iconKey: 'briefcase', defaultTitle: 'Business Equipment' },
  { label: 'Transport or a vehicle', iconKey: 'car', defaultTitle: 'Transport Goal' },
  { label: 'Housing or construction', iconKey: 'home', defaultTitle: 'House Construction' },
  { label: 'Wedding or family events', iconKey: 'heart', defaultTitle: 'Family Event' },
  { label: 'Personal goals', iconKey: 'target', defaultTitle: 'Personal Goal' },
  { label: 'Something else', iconKey: 'target', defaultTitle: 'My First Goal' },
];

const Q5_OPTIONS = [
  'MK500–MK1,000.',
  'MK1,000–MK5,000.',
  'MK5,000–MK10,000.',
  'MK10,000 or more.',
  'It depends on what I earn.',
];

const COMPANION_SUGGESTIONS = ['Pocket5', 'Kamba', 'Moyo', 'Tsogolo'];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  user,
  onComplete,
  onSignOut,
}) => {
  const [step, setStep] = useState<number>(1); // 1..6 questions, 7 = completion
  const [incomeSource, setIncomeSource] = useState<string>('');
  const [incomeFrequency, setIncomeFrequency] = useState<string>('');
  const [savingCategories, setSavingCategories] = useState<string[]>([]);
  const [firstGoalTargetInput, setFirstGoalTargetInput] = useState<string>('');
  const [comfortableAmountRange, setComfortableAmountRange] =
    useState<string>('');
  const [companionName, setCompanionName] = useState<string>('');

  const firstName = user.fullName.split(' ')[0] || user.fullName;

  const toggleCategory = (cat: string) => {
    setSavingCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleFinish = () => {
    const parsedTarget = firstGoalTargetInput.trim()
      ? Math.max(500, Math.round(Number(firstGoalTargetInput)))
      : null;
    const cleanCompanion = companionName.trim() || 'Pocket5';

    const responses: OnboardingResponses = {
      userId: user.id,
      incomeSource: incomeSource || 'Skipped',
      incomeFrequency: incomeFrequency || 'Skipped',
      savingCategories,
      firstGoalTargetMwk:
        parsedTarget && Number.isFinite(parsedTarget) ? parsedTarget : null,
      comfortableAmountRange: comfortableAmountRange || 'Skipped',
      companionName: cleanCompanion,
      completedAt: new Date().toISOString(),
    };

    // Create one thoughtful starter goal from their onboarding choices (never forcing 5 goals)
    let initialGoal: SavingsGoal | null = null;
    if (savingCategories.length > 0 || (parsedTarget && parsedTarget > 0)) {
      const firstCategory = savingCategories[0] || 'Personal goals';
      const matched = Q3_OPTIONS.find((item) => item.label === firstCategory);
      initialGoal = {
        id: `goal_${Date.now()}`,
        userId: user.id,
        name: matched?.defaultTitle || 'My First Goal',
        category: firstCategory,
        iconKey: matched?.iconKey || 'target',
        targetAmountMwk: parsedTarget && parsedTarget > 0 ? parsedTarget : 25000,
        currentAmountMwk: 0,
        createdAt: new Date().toISOString(),
        isActive: true,
      };
    }

    onComplete(responses, initialGoal);
  };

  const progressPercent = step <= 6 ? Math.round((step / 6) * 100) : 100;

  return (
    <div className="min-h-screen bg-[#F7F8F7] flex flex-col">
      <header className="px-4 sm:px-6 h-16 max-w-3xl w-full mx-auto flex items-center justify-between">
        <BrandMark />
        <button
          type="button"
          onClick={onSignOut}
          className="text-xs sm:text-sm font-medium text-[#54635D] hover:text-[#111816] cursor-pointer"
        >
          Sign out
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
        <div className="w-full max-w-xl bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 space-y-6">
          {/* Progress Bar */}
          {step <= 6 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-[#54635D]">
                <span>Welcome, {firstName}</span>
                <span className="font-mono tabular-nums">
                  Question {step} of 6
                </span>
              </div>
              <div className="h-1.5 bg-[#EFF3F1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0D5C46] transition-all duration-200 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Question 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  What best describes how you earn money?
                </h1>
                <p className="text-sm text-[#54635D]">
                  This helps us tailor Pocket5 to how money comes into your life.
                </p>
              </div>
              <div className="space-y-2">
                {Q1_OPTIONS.map((option) => {
                  const selected = incomeSource === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setIncomeSource(option)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#0D5C46] bg-[#EFF3F1] text-[#0D5C46]'
                          : 'border-[#DCE3DF] bg-white text-[#111816] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  How often do you usually receive money?
                </h1>
                <p className="text-sm text-[#54635D]">
                  There is no right answer—Pocket5 works whether you earn daily or
                  irregularly.
                </p>
              </div>
              <div className="space-y-2">
                {Q2_OPTIONS.map((option) => {
                  const selected = incomeFrequency === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setIncomeFrequency(option)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#0D5C46] bg-[#EFF3F1] text-[#0D5C46]'
                          : 'border-[#DCE3DF] bg-white text-[#111816] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question 3 */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  What would you like to save for?
                </h1>
                <p className="text-sm text-[#54635D]">
                  Select as many as you like. You can change or add goals anytime.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Q3_OPTIONS.map((option) => {
                  const selected = savingCategories.includes(option.label);
                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => toggleCategory(option.label)}
                      className={`text-left px-3.5 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? 'border-[#0D5C46] bg-[#EFF3F1] text-[#0D5C46]'
                          : 'border-[#DCE3DF] bg-white text-[#111816] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      <span>{option.label}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question 4 */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  How much would you ideally like to save towards your first goal?
                </h1>
                <p className="text-sm text-[#54635D]">
                  This is only a helpful target, not a commitment or compulsory
                  contribution. You can leave this blank or adjust it later.
                </p>
              </div>

              <div className="space-y-3">
                <label
                  htmlFor="first-goal-target"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Optional target amount (MWK)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-[#54635D]">
                    MK
                  </span>
                  <input
                    id="first-goal-target"
                    type="number"
                    min={0}
                    step={500}
                    placeholder="e.g. 50000"
                    value={firstGoalTargetInput}
                    onChange={(e) => setFirstGoalTargetInput(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-base text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {[15000, 50000, 100000, 250000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFirstGoalTargetInput(String(preset))}
                      className="px-3 py-1.5 text-xs font-mono tabular-nums bg-[#F7F8F7] border border-[#DCE3DF] hover:bg-[#EFF3F1] rounded-lg text-[#111816] cursor-pointer"
                    >
                      MK {preset.toLocaleString('en-MW')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Question 5 */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  How much would you comfortably be able to put aside when money
                  comes in?
                </h1>
                <p className="text-sm text-[#54635D]">
                  This is only to understand your preference. It is not a minimum
                  deposit requirement.
                </p>
              </div>
              <div className="space-y-2">
                {Q5_OPTIONS.map((option) => {
                  const selected = comfortableAmountRange === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setComfortableAmountRange(option)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'border-[#0D5C46] bg-[#EFF3F1] text-[#0D5C46]'
                          : 'border-[#DCE3DF] bg-white text-[#111816] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Question 6 */}
          {step === 6 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#111816]">
                  What should we call your savings companion?
                </h1>
                <p className="text-sm text-[#54635D]">
                  Give your Pocket5 space a friendly nickname, or skip this step if
                  you prefer.
                </p>
              </div>
              <div className="space-y-3">
                <input
                  type="text"
                  maxLength={28}
                  placeholder="e.g. Kamba, My Goal Jar, or Pocket5"
                  value={companionName}
                  onChange={(e) => setCompanionName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-base text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
                <div className="flex flex-wrap gap-2">
                  {COMPANION_SUGGESTIONS.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setCompanionName(name)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                        companionName === name
                          ? 'bg-[#0D5C46] text-white border-[#0D5C46]'
                          : 'bg-[#F7F8F7] text-[#111816] border-[#DCE3DF] hover:bg-[#EFF3F1]'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Completion Screen */}
          {step === 7 && (
            <div className="py-4 text-center space-y-5">
              <div className="w-12 h-12 rounded-xl bg-[#EFF3F1] text-[#0D5C46] inline-flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
                  You&apos;re ready to start keeping a little aside.
                </h1>
                <p className="text-sm sm:text-base text-[#3D4A45] max-w-md mx-auto leading-relaxed">
                  Save what you can, whenever money comes in. Your companion{' '}
                  <strong className="font-semibold text-[#111816]">
                    {companionName.trim() || 'Pocket5'}
                  </strong>{' '}
                  is set up and waiting.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleFinish}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
                >
                  Enter Pocket5
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          {step <= 6 && (
            <div className="border-t border-[#DCE3DF] pt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#3D4A45] hover:text-[#111816] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <div className="flex items-center gap-2">
                {step >= 4 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="px-4 py-2.5 text-sm font-medium text-[#54635D] hover:text-[#111816] cursor-pointer"
                  >
                    Skip
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
