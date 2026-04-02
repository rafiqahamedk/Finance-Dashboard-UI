import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockTransactions } from '../data/mockData'

const useStore = create(
  persist(
    (set, get) => ({
      role: 'viewer',
      setRole: (role) => set({ role }),

      darkMode: false,
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

      transactions: mockTransactions,

      addTransaction: (tx) =>
        set((s) => ({ transactions: [{ ...tx, id: Date.now().toString() }, ...s.transactions] })),

      updateTransaction: (id, updated) =>
        set((s) => ({ transactions: s.transactions.map((t) => t.id === id ? { ...t, ...updated } : t) })),

      deleteTransaction: (id) =>
        set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),

      filters: {
        search: '', type: 'all', category: 'all',
        dateFrom: '', dateTo: '', sortBy: 'date', sortDir: 'desc',
      },

      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () =>
        set({ filters: { search:'', type:'all', category:'all', dateFrom:'', dateTo:'', sortBy:'date', sortDir:'desc' } }),

      getFilteredTransactions: () => {
        const { transactions, filters } = get()
        let result = [...transactions]
        if (filters.search) {
          const q = filters.search.toLowerCase()
          result = result.filter((t) =>
            t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
          )
        }
        if (filters.type !== 'all') result = result.filter((t) => t.type === filters.type)
        if (filters.category !== 'all') result = result.filter((t) => t.category === filters.category)
        if (filters.dateFrom) result = result.filter((t) => t.date >= filters.dateFrom)
        if (filters.dateTo) result = result.filter((t) => t.date <= filters.dateTo)
        result.sort((a, b) => {
          const diff = filters.sortBy === 'date' ? a.date.localeCompare(b.date) : a.amount - b.amount
          return filters.sortDir === 'asc' ? diff : -diff
        })
        return result
      },
    }),
    {
      name: 'finance-dashboard',
      partialize: (s) => ({ transactions: s.transactions, darkMode: s.darkMode, role: s.role }),
    }
  )
)

export default useStore
