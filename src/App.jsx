import { useState, useEffect } from 'react'
import useStore from './store/useStore'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import DashboardPage from './components/DashboardPage'
import TransactionsPage from './components/TransactionsPage'
import InsightsPage from './components/InsightsPage'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const darkMode = useStore((s) => s.darkMode)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <Sidebar active={page} setActive={setPage} open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header page={page} setOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {page === 'dashboard'    && <DashboardPage />}
          {page === 'transactions' && <TransactionsPage />}
          {page === 'insights'     && <InsightsPage />}
        </main>
      </div>
    </div>
  )
}
