import { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import useStore from '../store/useStore'
import { CATEGORY_COLORS } from '../data/mockData'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value, percent } = payload[0].payload
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200">{name}</p>
      <p className="text-gray-500 dark:text-gray-400">
        ${value.toLocaleString()} ({(percent * 100).toFixed(1)}%)
      </p>
    </div>
  )
}

export default function SpendingChart() {
  const transactions = useStore((s) => s.transactions)

  const data = useMemo(() => {
    const map = {}
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm h-full">
      <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">Spending Breakdown</h2>
      {data.length === 0 ? (
        <div className="h-52 flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm">
          No expense data
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2 max-h-36 overflow-y-auto pr-1">
            {data.slice(0, 6).map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: CATEGORY_COLORS[d.name] || '#94a3b8' }}
                  />
                  <span className="text-gray-600 dark:text-gray-400 truncate">{d.name}</span>
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium ml-2 flex-shrink-0">
                  ${d.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
