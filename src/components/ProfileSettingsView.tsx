import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  FeeModel,
  FeeScheduleConfig,
  OnboardingResponses,
  UserProfile,
} from '../types/pocket5';

interface ProfileSettingsViewProps {
  user: UserProfile;
  onboarding: OnboardingResponses | null;
  feeConfig: FeeScheduleConfig;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onUpdateFeeConfig: (updated: FeeScheduleConfig) => void;
  onResetToDemoData: () => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  user,
  onboarding,
  feeConfig,
  onUpdateProfile,
  onUpdateFeeConfig,
  onResetToDemoData,
}) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [companionName, setCompanionName] = useState(user.companionName);
  const [email, setEmail] = useState(user.email || '');
  const [flatFee, setFlatFee] = useState(String(feeConfig.flatFeeMwk));
  const [pctFee, setPctFee] = useState(String(feeConfig.percentageFee));
  const [feeModel, setFeeModel] = useState<FeeModel>(feeConfig.model);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      fullName: fullName.trim() || user.fullName,
      companionName: companionName.trim() || 'Pocket5',
      email: email.trim() || undefined,
    });
    setSavedMessage('Profile details updated.');
    setTimeout(() => setSavedMessage(null), 3000);
  };

  const handleSaveFeeConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateFeeConfig({
      ...feeConfig,
      model: feeModel,
      flatFeeMwk: Math.max(0, Math.round(Number(flatFee) || 0)),
      percentageFee: Math.max(0, Number(pctFee) || 0),
    });
    setSavedMessage('Illustrative prototype fee schedule updated.');
    setTimeout(() => setSavedMessage(null), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
          Profile &amp; Settings
        </h1>
        <p className="text-sm text-[#3D4A45]">
          Manage your account details, savings companion name, and configurable
          prototype fee schedule.
        </p>
      </div>

      {savedMessage && (
        <div className="p-3.5 rounded-lg bg-[#EFF3F1] border border-[#0D5C46]/30 text-sm text-[#0D5C46] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Profile */}
        <form
          onSubmit={handleSaveProfile}
          className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#111816]">
            Personal details
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="prof-name"
              className="block text-sm font-medium text-[#111816]"
            >
              Full name
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="prof-phone"
              className="block text-sm font-medium text-[#111816]"
            >
              Phone number
            </label>
            <input
              id="prof-phone"
              type="text"
              disabled
              value={user.phoneNumber}
              className="w-full px-3.5 py-2.5 bg-[#EFF3F1] border border-[#DCE3DF] rounded-lg font-mono text-sm text-[#54635D]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="prof-email"
              className="block text-sm font-medium text-[#111816]"
            >
              Email (optional)
            </label>
            <input
              id="prof-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="prof-companion"
              className="block text-sm font-medium text-[#111816]"
            >
              Savings companion name
            </label>
            <input
              id="prof-companion"
              type="text"
              maxLength={28}
              value={companionName}
              onChange={(e) => setCompanionName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816]"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
          >
            Save profile
          </button>
        </form>

        {/* Configurable Illustrative Fee Schedule */}
        <form
          onSubmit={handleSaveFeeConfig}
          className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#0D5C46]" />
            <h2 className="font-display text-lg font-bold text-[#111816]">
              Configurable Illustrative Fee Schedule
            </h2>
          </div>

          <p className="text-xs text-[#54635D] leading-relaxed">
            Adjust how the development prototype calculates illustrative Airtel
            Money transaction fees. Pocket5 does not hardcode official Airtel
            tariffs.
          </p>

          <div className="space-y-2">
            <p className="text-sm font-medium text-[#111816]">Fee model</p>
            <div className="flex items-center gap-1 p-1 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg">
              <button
                type="button"
                onClick={() => setFeeModel('deduct_from_deposit')}
                className={`flex-1 py-2 px-2 text-xs font-medium rounded-md cursor-pointer ${
                  feeModel === 'deduct_from_deposit'
                    ? 'bg-[#0D5C46] text-white'
                    : 'text-[#3D4A45]'
                }`}
              >
                Deduct from deposit
              </button>
              <button
                type="button"
                onClick={() => setFeeModel('paid_separately')}
                className={`flex-1 py-2 px-2 text-xs font-medium rounded-md cursor-pointer ${
                  feeModel === 'paid_separately'
                    ? 'bg-[#0D5C46] text-white'
                    : 'text-[#3D4A45]'
                }`}
              >
                Paid separately
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="cfg-flat-fee"
                className="block text-sm font-medium text-[#111816]"
              >
                Flat fee (MK)
              </label>
              <input
                id="cfg-flat-fee"
                type="number"
                min={0}
                step={10}
                value={flatFee}
                onChange={(e) => setFlatFee(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-sm text-[#111816]"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="cfg-pct-fee"
                className="block text-sm font-medium text-[#111816]"
              >
                Percentage (%)
              </label>
              <input
                id="cfg-pct-fee"
                type="number"
                min={0}
                max={15}
                step={0.1}
                value={pctFee}
                onChange={(e) => setPctFee(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg font-mono tabular-nums text-sm text-[#111816]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg cursor-pointer"
          >
            Update fee schedule
          </button>
        </form>
      </div>

      {/* Onboarding Summary & Demo Reset */}
      <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#111816]">
              Your saved preferences &amp; demo controls
            </h2>
            <p className="text-xs text-[#54635D]">
              Captured during guided onboarding so your savings experience stays
              personal.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetToDemoData}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111816] bg-[#F7F8F7] border border-[#DCE3DF] hover:bg-[#EFF3F1] rounded-lg whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load / Reset Demo Account
          </button>
        </div>

        {onboarding && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-[#DCE3DF] pt-4 text-xs">
            <div>
              <dt className="text-[#54635D]">How you earn</dt>
              <dd className="font-medium text-[#111816] mt-0.5">
                {onboarding.incomeSource}
              </dd>
            </div>
            <div>
              <dt className="text-[#54635D]">Frequency</dt>
              <dd className="font-medium text-[#111816] mt-0.5">
                {onboarding.incomeFrequency}
              </dd>
            </div>
            <div>
              <dt className="text-[#54635D]">Comfortable range</dt>
              <dd className="font-medium text-[#111816] mt-0.5">
                {onboarding.comfortableAmountRange}
              </dd>
            </div>
            <div>
              <dt className="text-[#54635D]">Focus areas</dt>
              <dd className="font-medium text-[#111816] mt-0.5">
                {onboarding.savingCategories.length > 0
                  ? onboarding.savingCategories.join(', ')
                  : 'Custom'}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
};
