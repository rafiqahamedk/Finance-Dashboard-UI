import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle, Award } from 'lucide-react'
import useStore from '../store/useStore'
import { CATEGORY_COLORS } from '../data/mockData'

function InsightCard({ icon: Icon, color, title, value, sub }) {
  const bg = { green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400', red: 'bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400', blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400', amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' }
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
      <div className={`inline-flex p-2.5 rounded-xl mb-3 ${bg[color]}`}>
        <Icon size={20} />
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">{value}</p>
      {sub && <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>}
    </div>
  )
}

export default function InsightsPage() {
  const transactions = useStore((s) => s.transactions)

  const { monthly, topCategory, avgMonthlyExpense, avgMonthlyIncome, savingsRate, topMonth } = useMemo(() => {
    const monthMap = {}
    transactions.forEach((t) => {
      const key = t.date.slice(0, 7)
      if (!monthMap[key]) monthMap[key] = { income: 0, expense: 0 }
      monthMap[key][t.type] += t.amount
    })

    const monthly = Object.entries(monthMap).sort().map(([m, v]) => {
      const [y, mo] = m.split('-')
      return {
        month: new Date(+y, +mo - 1).toLocaleString('default', { month: 'short', year: '2-digit' }),
        income: v.income, expense: v.expense, net: v.income - v.expense,
      }
    })

    const catMap = {}
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount
    })
    const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0]

    const months = Object.values(monthMap)
    const avgMonthlyExpense = months.length ? (months.reduce((a, m) => a + m.expense, 0) / months.length).toFixed(0) : 0
    const avgMonthlyIncome  = months.length ? (months.reduce((a, m) => a + m.income,  0) / months.length).toFixed(0) : 0

    const totalIncome  = transactions.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0)
    const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
    const savingsRate  = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0

    const topMonth = monthly.reduce((best, m) => m.net > (best?.net ?? -Infinity) ? m : best, null)

    return { monthly, topCategory, avgMonthlyExpense, avgMonthlyIncome, savingsRate, topMonth }
  }, [transactions])

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: ${p.value.toLocaleString()}</p>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <InsightCard icon={AlertCircle} color="red"   title="Top Spending Category" value={topCategory[0]} sub={`$${topCategory[1].toLocaleString()} total`} />
        <InsightCard icon={TrendingDown} color="amber" title="Avg Monthly Expense"  value={`$${Number(avgMonthlyExpense).toLocaleString()}`} sub="Per month average" />
        <InsightCard icon={TrendingUp}  color="green" title="Avg Monthly Income"   value={`$${Number(avgMonthlyIncome).toLocaleString()}`}  sub="Per month average" />
        <InsightCard icon={Award}       color="blue"  title="Savings Rate"         value={`${savingsRate}%`} sub={topMonth ? `Best month: ${topMonth.month}` : ''} />
      </div>

      {/* Monthly comparison bar chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Monthly Income vs Expenses</h2>
        {monthly.length === 0 ? (
          <div className="h-48 flex items-center justify-center text-gray-400 text-sm">No data available</div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthly} margin={{ top: 5, right: 10, left: 0, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[&>line]:stroke-gray-700" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income"  name="Income"  fill="#22c55e" radius={[6,6,0,0]} maxBarSize={40} />
              <Bar dataKey="expense" name="Expense" fill="#f97316" radius={[6,6,0,0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        )}
        <div className="flex gap-4 mt-2 justify-center">
          {[['#22c55e','Income'],['#f97316','Expenses']].map(([c,l]) => (
            <div key={l} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <span className="w-3 h-3 rounded-full" style={{ background: c }} />{l}
            </div>
          ))}
        </div>
      </div>

      {/* Category breakdown table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Spending by Category</h2>
        {(() => {
          const catMap = {}
          transactions.filter((t) => t.type === 'expense').forEach((t) => {
            catMap[t.category] = (catMap[t.category] || 0) + t.amount
          })
          const total = Object.values(catMap).reduce((a, v) => a + v, 0)
          const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1])
          if (sorted.length === 0) return <p className="text-sm text-gray-400">No expense data</p>
          return (
            <div className="space-y-3">
              {sorted.map(([cat, amt]) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: CATEGORY_COLORS[cat] || '#94a3b8' }} />
                      {cat}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">${amt.toLocaleString()} <span className="text-gray-400">({((amt/total)*100).toFixed(1)}%)</span></span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(amt/total)*100}%`, background: CATEGORY_COLORS[cat] || '#94a3b8' }} />
                  </div>
                </div>
              ))}
            </div>
          )
        })()}
      </div>
    </div>
  )
}
