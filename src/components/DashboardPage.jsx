import SummaryCards from './SummaryCards'
import BalanceTrendChart from './BalanceTrendChart'
import SpendingChart from './SpendingChart'
import useStore from '../store/useStore'
import { CATEGORY_COLORS } from '../data/mockData'

function RecentTransactions() {
  const transactions = useStore((s) => s.transactions)
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
      <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Recent Transactions</h2>
      {recent.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No transactions yet</p>
      ) : (
        <div className="space-y-3">
          {recent.map((t) => (
            <div key={t.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: (CATEGORY_COLORS[t.category] || '#94a3b8') + '25' }}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.description}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{t.date} · {t.category}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold flex-shrink-0 ${
                t.type === 'income'
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-500 dark:text-red-400'
              }`}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <SpendingChart />
      </div>
      <RecentTransactions />
    </div>
  )
}
