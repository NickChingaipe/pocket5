import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search, XCircle } from 'lucide-react';
import { StatusIndicator } from './OverviewView';
import { formatMwk, getChannelDisplayName } from '../services/feeCalculator';
import { TransactionRecord, TransactionStatus } from '../types/pocket5';

interface TransactionsViewProps {
  transactions: TransactionRecord[];
  onSimulateResolvePending: (txId: string, outcome: 'successful' | 'failed') => void;
}

const FILTER_TABS: { id: 'all' | TransactionStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'successful', label: 'Successful' },
  { id: 'pending', label: 'Pending' },
  { id: 'failed', label: 'Failed' },
  { id: 'reversed', label: 'Reversed' },
];

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onSimulateResolvePending,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | TransactionStatus>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return transactions.filter((tx) => {
      if (statusFilter !== 'all' && tx.status !== statusFilter) return false;
      if (!q) return true;
      return (
        tx.reference.toLowerCase().includes(q) ||
        tx.goalName.toLowerCase().includes(q) ||
        tx.providerReference.toLowerCase().includes(q)
      );
    });
  }, [transactions, statusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
          Transaction History
        </h1>
        <p className="text-sm text-[#3D4A45]">
          Full record of simulated prototype deposits, disclosed fees, and net
          amounts credited to your goals.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#DCE3DF] rounded-lg">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-[#0D5C46] text-white'
                  : 'text-[#3D4A45] hover:text-[#111816]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#54635D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search reference or goal..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
          />
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white border border-[#DCE3DF] rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-1.5">
            <p className="text-sm font-semibold text-[#111816]">
              No matching transactions
            </p>
            <p className="text-xs text-[#54635D]">
              Try adjusting your status filter or make a simulated deposit to see
              records here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-[#DCE3DF] bg-[#F7F8F7] text-xs font-semibold text-[#54635D]">
                  <th className="py-3 px-4">Reference</th>
                  <th className="py-3 px-4">Date &amp; Time</th>
                  <th className="py-3 px-4">Type &amp; Goal</th>
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Fee</th>
                  <th className="py-3 px-4 text-right">Net Credited</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE3DF] text-sm">
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-[#F7F8F7] transition-colors align-top"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-mono text-xs font-semibold text-[#111816]">
                        {tx.reference}
                      </p>
                      <p className="font-mono text-[11px] text-[#54635D]">
                        {tx.providerReference}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#3D4A45] whitespace-nowrap font-mono tabular-nums">
                      {new Date(tx.createdAt).toLocaleString('en-MW', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#111816] capitalize">
                        {tx.type} · {tx.goalName}
                      </p>
                      {tx.note && (
                        <p className="text-xs text-[#54635D] mt-0.5">{tx.note}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#3D4A45] whitespace-nowrap">
                      {getChannelDisplayName(tx.channel)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#111816]">
                      {formatMwk(tx.grossAmountMwk)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#54635D]">
                      {formatMwk(tx.feeMwk)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-[#0D5C46]">
                      {tx.status === 'successful'
                        ? formatMwk(tx.netCreditedMwk)
                        : 'MK 0'}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-1.5">
                        <StatusIndicator status={tx.status} />
                        {tx.status === 'pending' && (
                          <div className="flex items-center gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                onSimulateResolvePending(tx.id, 'successful')
                              }
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-[#EFF3F1] text-[#0D5C46] hover:bg-[#DFEAE4] rounded cursor-pointer"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              Sim. Success
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onSimulateResolvePending(tx.id, 'failed')
                              }
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] rounded cursor-pointer"
                            >
                              <XCircle className="w-3 h-3" />
                              Sim. Fail
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
