import { useMemo } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import useStore from '../store/useStore'

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions)

  const data = useMemo(() => {
    const monthly = {}
    transactions.forEach((t) => {
      const key = t.date.slice(0, 7) // YYYY-MM
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 }
      if (t.type === 'income') monthly[key].income += t.amount
      else monthly[key].expense += t.amount
    })
    let running = 0
    return Object.entries(monthly).sort().map(([month, v]) => {
      running += v.income - v.expense
      const [y, m] = month.split('-')
      const label = new Date(+y, +m - 1).toLocaleString('default', { month: 'short', year: '2-digit' })
      return { month: label, income: v.income, expense: v.expense, balance: running }
    })
  }, [transactions])

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-lg text-sm">
        <p className="font-semibold text-gray-700 dark:text-gray-200 mb-2">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }} className="capitalize">
            {p.name}: ${p.value.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm">
      <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Balance Trend</h2>
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">No data available</div>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[&>line]:stroke-gray-700" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="income"  stroke="#22c55e" fill="url(#incGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="expense" stroke="#f97316" fill="url(#expGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="balance" stroke="#3b82f6" fill="url(#balGrad)" strokeWidth={2.5} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      )}
      <div className="flex gap-4 mt-3 justify-center">
        {[['#22c55e','Income'],['#f97316','Expenses'],['#3b82f6','Balance']].map(([c,l]) => (
          <div key={l} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span className="w-3 h-3 rounded-full" style={{ background: c }} />
            {l}
          </div>
        ))}
      </div>
    </div>
  )
}
