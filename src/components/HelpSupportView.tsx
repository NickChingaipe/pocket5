import React from 'react';
import { ShieldCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'Do I have to deposit money every month?',
    a: 'No. Pocket5 has no compulsory monthly contributions and no minimum saving commitment. You can put aside MK 500 today, MK 5,000 next week, or pause whenever earnings are quiet.',
  },
  {
    q: 'Does Pocket5 pay interest or investment returns?',
    a: 'No. Pocket5 is not an investment platform, a lending app, or cryptocurrency. It exists purely to help you keep what you earn and build toward meaningful personal goals.',
  },
  {
    q: 'How are Airtel Money transaction fees handled?',
    a: 'Transaction fees are configurable and always displayed clearly before you confirm a deposit. Depending on the configured fee schedule, the fee is either deducted from the available amount or paid separately.',
  },
  {
    q: 'Where is customer money held in a live deployment?',
    a: 'Pocket5 is designed so a licensed partner bank holds customer funds in customer-owned accounts. Pocket5 manages the goal-tracking interface and reconciles goal allocations with the bank records. In this development prototype, balances are demo figures only.',
  },
  {
    q: 'Can I withdraw before reaching my goal target?',
    a: 'Yes. You stay in control of your savings and can request withdrawals before reaching a goal target, subject to partner bank verification, limits, and disclosed channel charges—never a Pocket5 penalty.',
  },
];

export const HelpSupportView: React.FC = () => {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
          Help &amp; Support
        </h1>
        <p className="text-sm text-[#3D4A45]">
          Clear answers in simple English about how Pocket5 works.
        </p>
      </div>

      <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#0D5C46]">
          <ShieldCheck className="w-5 h-5" />
          <h2 className="font-display text-lg font-bold text-[#111816]">
            Our guiding philosophy
          </h2>
        </div>
        <p className="text-sm text-[#3D4A45] leading-relaxed">
          Save what you can. Build towards what matters. Little by little, it adds
          up—without complicated terms or pressure.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1.5"
          >
            <h3 className="font-semibold text-base text-[#111816]">{item.q}</h3>
            <p className="text-sm text-[#3D4A45] leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#EFF3F1] border border-[#DCE3DF] rounded-xl p-5 text-sm text-[#3D4A45] space-y-1">
        <p className="font-semibold text-[#111816]">Contact support</p>
        <p>
          Pocket5 Technologies (Malawi) · Area 3, Lilongwe · support@pocket5.io
        </p>
      </div>
    </div>
  );
};
