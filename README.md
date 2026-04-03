# FinTrack — Finance Dashboard UI

> A clean, interactive, and fully customizable personal finance dashboard built for the **Zorvyn FinTech Pvt. Ltd.** frontend internship assignment.

---

## Role-Based UI

Switch roles using the **Viewer / Admin** toggle in the top-right header.

- **Viewer** — read-only access, no add/edit/delete buttons
- **Admin** — full access: add transactions, edit inline, delete

## Assumptions

- Data is mock/static (no backend). Persisted via localStorage.
- Savings Rate card shows `%` not `$` (intentional for clarity).

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.4 | UI framework |
| Vite | 8.0.1 | Build tool & dev server |
| Zustand | 5.0.12 | State management with persistence |
| Recharts | 3.8.1 | Charts (area, bar, pie, line, stacked) |
| react-grid-layout | 2.2.3 | Drag, drop & resize widget grid |
| lucide-react | 1.7.0 | Icon library |
| CSS Variables | — | Theming system (dark / light mode) |
| Web Crypto API | — | SHA-256 password hashing (browser-native) |

---

## Features

### Authentication
- Sign Up with username, email, password, and role selection (Admin / Viewer)
- Sign In with email and password (SHA-256 hashed, stored in localStorage)
- **Demo login buttons** — jump straight in as Admin or Viewer without registering
- Password visibility toggle, form validation, duplicate email detection

### Dashboard Overview
- **4 KPI Cards** — Total Balance, Total Income, Total Expenses, Savings Rate
- **Balance Trend** — Area chart showing monthly income vs expenses over 6 months
- **Spending Breakdown** — Pie/Donut chart by category
- **Configurable grid** — 12-column layout powered by react-grid-layout
- Widgets can be dragged, dropped, and resized in Configure mode

### Widget Library (13 types)
| Group | Widgets |
|---|---|
| KPI | KPI Card (Balance / Income / Expenses / Savings Rate) |
| Charts | Line/Area Chart, Bar Chart, Stacked Bar Chart, Pie/Donut Chart, Area Chart |
| Analytics | Top Spending Categories, Cash Flow Summary, Monthly Comparison |
| Data | Transactions Table, Recent Transactions |
| Insights | Insights Panel, Alerts & Notifications |

### Transactions Section
- Full table with: Date, Description, Place, Category, Type, Amount, Status
- **Search** — by description, category, or place/merchant
- **Filter** — by transaction type (income / expense) and category
- **Sort** — by date (newest / oldest) and amount (highest / lowest)
- **Click any row** → detailed transaction modal showing all fields
- **Admin only** — Add, Edit, Delete transactions via form modal
- Auto-generated Reference ID (TXN-YYYYMMDD-XXXX) on every transaction

### Transaction Form Fields
- Description, Place / Merchant, Amount (₹), Date
- Category, Type (Income / Expense)
- Payment Method, Status (Completed / Pending)
- Notes (optional)
- Reference ID — auto-generated, read-only, shown during form fill

### Insights Page
- Highest spending category with total amount
- Savings rate with contextual advice
- Expense trend (month-over-month: increased / decreased)
- Net balance (all time)
- Monthly comparison bar chart (income vs expenses)
- Category breakdown with progress bars and percentages

### Role-Based UI
| Feature | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Configure dashboard | ✅ | ✅ |

### Customize Dashboard
- Enter **Configure mode** via the "Configure Dashboard" button
- **Drag** widgets to reorder using the grip handle
- **Resize** widgets using the bottom-right resize handle
- **Add** new widgets from the palette (left panel)
- **Configure** each widget — title, color, KPI type, metric, date range, size
- **Delete** any widget with the trash icon
- **Reset** layout to default at any time
- All layout changes persist to localStorage automatically

### Global Filters
- **Tab navigation** — All / Income / Expense filters update all dashboard widgets
- Per-widget date range filter in each widget's settings panel

### Dark / Light Mode
- Toggle via the moon/sun icon in the header
- Deep violet dark theme (default)
- Clean slate light theme

### Notifications
- Bell icon in header with unread badge count
- Click individual notifications to mark as read
- "Mark all as read" button
- "All caught up ✓" state when no unread notifications

---

## Project Structure

```
src/
├── components/
│   ├── AuthPage.jsx              # Sign in / Sign up / Demo login
│   ├── ConfigurableDashboard.jsx # react-grid-layout canvas + config mode
│   ├── DashboardFilters.jsx      # Legacy filter bar (date, category, type)
│   ├── DashboardTabs.jsx         # All / Income / Expense tab navigation
│   ├── Header.jsx                # Top navbar (notifications, profile, dark mode)
│   ├── InsightsPage.jsx          # Insights & charts dedicated page
│   ├── Sidebar.jsx               # Left navigation sidebar
│   ├── TransactionDetail.jsx     # Click-to-view transaction detail modal
│   ├── TransactionModal.jsx      # Add / Edit transaction form
│   ├── TransactionsPage.jsx      # Full transactions table with filters
│   └── widgets/
│       ├── WidgetContent.jsx     # Renders all 13 widget types
│       ├── WidgetConfigPanel.jsx # Per-widget settings drawer (right panel)
│       ├── WidgetPalette.jsx     # Add widget panel (left panel)
│       └── WidgetShell.jsx       # Widget wrapper (title bar, hover actions)
├── data/
│   └── mockData.js               # 60 Indian transactions (Nov 2025 – Apr 2026)
├── store/
│   ├── useStore.js               # Main app state — auth, transactions, filters
│   └── gridStore.js              # Dashboard grid layout state
├── styles/
│   └── detail-overrides.css      # Transaction detail modal overrides
├── utils/
│   └── crypto.js                 # SHA-256 hashing + email validation
├── App.jsx                       # Root component — auth gate + page routing
├── main.jsx                      # React entry point
└── index.css                     # Full design system (CSS variables, components)
```

---

## Mock Data

60 hand-crafted Indian transactions across 6 months (November 2025 – April 2026).

Each transaction includes:
- `description` — transaction name
- `place` — real Indian location / merchant (e.g. DMart Koramangala, Infosys Bengaluru)
- `amount` — realistic INR amounts (₹119 Spotify to ₹92,000 salary)
- `date` — actual dates spread across 6 months
- `category` — Food, Transport, Shopping, Health, Entertainment, Utilities, Salary, Freelance, Investment
- `type` — income / expense
- `notes` — human-readable context
- `paymentMethod` — UPI, HDFC Debit, SBI Credit, NEFT, Cash, Paytm, etc.
- `status` — completed / pending
- `reference` — TXN-2025-XXXX format

---

## State Management Approach

Two Zustand stores with `persist` middleware:

**`useStore`** — main application state
- `currentUser` / `users` — authentication
- `transactions` — full transaction list with CRUD
- `role` — viewer / admin
- `darkMode` — theme toggle
- `filters` — search, type, category, sort
- `dashPrefs` — tab filter, widget visibility preferences

**`gridStore`** — dashboard layout state
- `layout` — array of widget positions (x, y, w, h in react-grid-layout format)
- `configMode` — edit mode toggle
- `onLayoutChange` — syncs RGL drag/resize back to store

Both stores persist to `localStorage` and survive page refreshes.

---

## Responsive Design

| Breakpoint | Columns | Layout |
|---|---|---|
| Desktop (≥1200px) | 12 columns | Full side-by-side widgets |
| Tablet (≥900px) | 8 columns | Reduced width widgets |
| Small tablet (≥600px) | 4 columns | Compact layout |
| Mobile (≥480px) | 2 columns | Near-stacked |
| Mobile (< 480px) | 1 column | Fully stacked |

---

## Assignment Requirements Coverage

| Requirement | Implementation |
|---|---|
| Summary cards (Balance, Income, Expenses) | ✅ 4 KPI widgets on dashboard |
| Time-based visualization | ✅ Line/Area chart — monthly trend |
| Categorical visualization | ✅ Pie/Donut chart — spending by category |
| Transactions list with date, amount, category, type | ✅ Full table in Transactions page |
| Simple filtering | ✅ Search + type + category filter |
| Sorting | ✅ Date and amount sort |
| Role-based UI (Viewer / Admin) | ✅ Set at sign-up, enforced throughout |
| Insights section | ✅ Dedicated Insights page |
| Highest spending category | ✅ Shown in Insights |
| Monthly comparison | ✅ Bar chart in Insights |
| State management | ✅ Zustand with localStorage persistence |
| Responsive design | ✅ 5 breakpoints |
| Empty / no data states | ✅ Handled in all widgets |
| Dark mode | ✅ Toggle in header |
| Data persistence | ✅ localStorage via Zustand persist |
| Animations & transitions | ✅ Modal-in, fade-up, slide panels |

---

## Assumptions

- All data is mock/static — no backend required
- Role switching is frontend-only for demonstration purposes
- Password hashing uses SHA-256 via the browser's Web Crypto API (production would use bcrypt server-side)
- All monetary values are in Indian Rupees (₹) using `en-IN` locale formatting

---

## Feature Summary

| # | Feature | Description |
|---|---|---|
| 1 | Authentication | Sign Up / Sign In with SHA-256 hashed passwords, role selection, demo login |
| 2 | Dashboard Overview | 4 KPI cards, area chart, pie chart, configurable 12-column grid |
| 3 | Widget Library | 13 widget types — KPI, charts, analytics, data, insights |
| 4 | Drag & Drop Grid | react-grid-layout with drag, resize, add, delete, reset |
| 5 | Transactions Table | Full CRUD (Admin), search, filter, sort, click-to-view detail |
| 6 | Transaction Detail | Modal showing place, payment method, notes, reference ID, status |
| 7 | Transaction Form | Description, place, amount (₹), date, category, type, payment method, status, notes, auto reference ID |
| 8 | Insights Page | Top category, savings rate, expense trend, monthly comparison chart, category breakdown |
| 9 | Role-Based UI | Viewer (read-only) vs Admin (full CRUD) — enforced across all pages |
| 10 | Global Tab Filters | All / Income / Expense tabs update all dashboard widgets instantly |
| 11 | Per-Widget Filters | Each widget has its own independent date range filter |
| 12 | Dark / Light Mode | Deep violet dark theme (default) + clean light theme, persisted |
| 13 | Notifications | Bell with unread badge, mark individual or all as read |
| 14 | State Management | Two Zustand stores with localStorage persistence |
| 15 | Responsive Design | 5 breakpoints from 12-column desktop to 1-column mobile |
| 16 | Mock Data | 60 realistic Indian transactions across 6 months with full metadata |

---

## Conclusion

FinTrack demonstrates a complete, production-quality frontend architecture for a personal finance dashboard. The project covers every core requirement of the assignment — summary cards, time-based and categorical visualizations, a filterable and sortable transactions section, a dedicated insights page, and role-based UI behavior — while going significantly beyond the basics with a fully configurable drag-and-drop widget grid, per-widget settings, a rich transaction detail view, authentication with password hashing, and a polished dark-themed design system.

The codebase is modular and scalable: each widget is an independent component, state is cleanly separated into two Zustand stores, and the layout system is built on react-grid-layout making it straightforward to extend with new widget types or backend integration in the future.

---

## License

MIT License

Copyright (c) 2026 Rafiq Ahamed K

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


