import {
  FeeBreakdown,
  FeeModel,
  FeeScheduleConfig,
  PaymentChannel,
} from '../types/pocket5';

/**
 * Default illustrative fee configuration for development prototype use only.
 *
 * IMPORTANT:
 * - This is NOT an official Airtel Money tariff.
 * - Real tariffs come from the configured payment partner / backend schedule
 *   and are always disclosed to the customer before confirmation.
 */
export const DEFAULT_ILLUSTRATIVE_FEE_CONFIG: FeeScheduleConfig = {
  channel: 'airtel_money',
  model: 'deduct_from_deposit',
  flatFeeMwk: 50,
  percentageFee: 0,
  label: 'Illustrative prototype schedule (configurable)',
  isIllustrativePrototype: true,
};

export function formatMwk(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `MK ${safe.toLocaleString('en-MW')}`;
}

export function formatCompactMwk(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `MK${safe.toLocaleString('en-MW')}`;
}

export function calculateIllustrativeFee(
  availableAmountMwk: number,
  config: FeeScheduleConfig
): FeeBreakdown {
  const safeAmount = Math.max(0, Math.round(availableAmountMwk || 0));

  if (safeAmount === 0) {
    return {
      availableAmountMwk: 0,
      feeMwk: 0,
      netDepositedMwk: 0,
      totalCustomerPaysMwk: 0,
      feeModel: config.model,
      scheduleLabel: config.label,
    };
  }

  const percentagePart = Math.round(safeAmount * (config.percentageFee / 100));
  const rawFee = Math.max(0, Math.round(config.flatFeeMwk + percentagePart));

  if (config.model === 'deduct_from_deposit') {
    const appliedFee = Math.min(rawFee, safeAmount);
    const netDepositedMwk = Math.max(0, safeAmount - appliedFee);
    return {
      availableAmountMwk: safeAmount,
      feeMwk: appliedFee,
      netDepositedMwk,
      totalCustomerPaysMwk: safeAmount,
      feeModel: 'deduct_from_deposit',
      scheduleLabel: config.label,
    };
  }

  // 'paid_separately' model: full intended savings amount reaches goal;
  // mobile money fee is charged separately by the channel.
  return {
    availableAmountMwk: safeAmount,
    feeMwk: rawFee,
    netDepositedMwk: safeAmount,
    totalCustomerPaysMwk: safeAmount + rawFee,
    feeModel: 'paid_separately',
    scheduleLabel: config.label,
  };
}

export function getFeeModelDescription(model: FeeModel): string {
  if (model === 'deduct_from_deposit') {
    return 'Fee deducted from the available amount before crediting your savings goal.';
  }
  return 'Fee paid separately on top of your deposit so 100% of your chosen amount reaches your goal.';
}

export function getChannelDisplayName(channel: PaymentChannel): string {
  switch (channel) {
    case 'airtel_money':
      return 'Airtel Money';
    case 'tnm_mpamba':
      return 'TNM Mpamba';
    case 'bank_transfer':
      return 'Bank Transfer';
  }
}
