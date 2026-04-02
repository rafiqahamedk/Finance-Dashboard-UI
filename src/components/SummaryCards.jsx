import { Wallet, TrendingUp, TrendingDown, Activity } from 'lucide-react'
import useStore from '../store/useStore'

function Card({ title, value, icon: Icon, color, sub }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${color}`}>${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          {sub && <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>}
        </div>
        <div className={`p-3 rounded-xl ${color === 'text-green-600' ? 'bg-green-50 dark:bg-green-900/20' : color === 'text-red-500' ? 'bg-red-50 dark:bg-red-900/20' : color === 'text-blue-600' ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-purple-50 dark:bg-purple-900/20'}`}>
          <Icon size={22} className={color} />
        </div>
      </div>
    </div>
  )
}

export default function SummaryCards() {
  const transactions = useStore((s) => s.transactions)

  const income  = transactions.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0)
  const expense = transactions.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0)
  const balance = income - expense
  const savings = income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card title="Total Balance"  value={balance} icon={Wallet}       color="text-blue-600"  sub="All time net" />
      <Card title="Total Income"   value={income}  icon={TrendingUp}   color="text-green-600" sub={`${transactions.filter(t=>t.type==='income').length} transactions`} />
      <Card title="Total Expenses" value={expense} icon={TrendingDown} color="text-red-500"   sub={`${transactions.filter(t=>t.type==='expense').length} transactions`} />
      <Card title="Savings Rate"   value={savings} icon={Activity}     color="text-purple-600" sub="Income vs Expenses" />
    </div>
  )
}
