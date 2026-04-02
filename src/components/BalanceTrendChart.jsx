import { useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import useStore from '../store/useStore'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: ${Number(p.value).toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions)

  const data = useMemo(() => {
    const monthly = {}
    transactions.forEach((t) => {
      const key = t.date.slice(0, 7)
      if (!monthly[key]) monthly[key] = { income: 0, expense: 0 }
      monthly[key][t.type === 'income' ? 'income' : 'expense'] += t.amount
    })
    let running = 0
    return Object.entries(monthly).sort().map(([month, v]) => {
      running += v.income - v.expense
      const [y, m] = month.split('-')
      const label = new Date(+y, +m - 1).toLocaleString('default', { month: 'short', year: '2-digit' })
      return { month: label, Income: v.income, Expenses: v.expense, Balance: running }
    })
  }, [transactions])

  const legends = [
    { key: 'Income',   color: '#22c55e' },
    { key: 'Expenses', color: '#f97316' },
    { key: 'Balance',  color: '#3b82f6' },
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm h-full">
      <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Balance Trend</h2>
      {data.length === 0 ? (
        <div className="h-52 flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
          No data available
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                {legends.map(({ key, color }) => (
                  <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              {legends.map(({ key, color }) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={color}
                  fill={`url(#grad-${key})`}
                  strokeWidth={key === 'Balance' ? 2.5 : 2}
                  dot={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3 justify-center">
            {legends.map(({ key, color }) => (
              <div key={key} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <span className="w-3 h-3 rounded-full" style={{ background: color }} />
                {key}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
