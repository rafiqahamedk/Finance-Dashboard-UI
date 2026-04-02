# Finance Dashboard UI

A clean, interactive finance dashboard built with React + Vite + Tailwind CSS.

## Tech Stack

- **React 19** + **Vite 8** — fast dev setup
- **Tailwind CSS** (v4 via `@tailwindcss/vite`) — utility-first styling
- **Zustand** — lightweight state management with localStorage persistence
- **Recharts** — charts (AreaChart, PieChart, BarChart)
- **Lucide React** — icons
- **date-fns** — date utilities

## Features

| Feature | Details |
|---|---|
| Dashboard Overview | Summary cards (Balance, Income, Expenses, Savings Rate) |
| Balance Trend | Area chart showing monthly income, expenses, and running balance |
| Spending Breakdown | Donut pie chart by category |
| Transactions | Sortable table with search, filter by type/category/date range |
| Role-Based UI | Admin can add/edit/delete; Viewer is read-only. Toggle in header |
| Insights | Top spending category, monthly comparison bar chart, category progress bars |
| Dark Mode | Toggle in header, persisted to localStorage |
| Responsive | Mobile sidebar drawer, responsive grid layouts |
| Persistence | Zustand `persist` middleware saves to localStorage |

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── DashboardPage.jsx
│   ├── SummaryCards.jsx
│   ├── BalanceTrendChart.jsx
│   ├── SpendingChart.jsx
│   ├── TransactionsPage.jsx
│   ├── TransactionModal.jsx
│   └── InsightsPage.jsx
├── data/
│   └── mockData.js        # 60 mock transactions across 6 months
├── store/
│   └── useStore.js        # Zustand store (role, darkMode, transactions, filters)
├── App.jsx
└── main.jsx
```

## Role-Based UI

Switch roles using the **Viewer / Admin** toggle in the top-right header.

- **Viewer** — read-only access, no add/edit/delete buttons
- **Admin** — full access: add transactions, edit inline, delete

## Assumptions

- Data is mock/static (no backend). Persisted via localStorage.
- Savings Rate card shows `%` not `$` (intentional for clarity).
