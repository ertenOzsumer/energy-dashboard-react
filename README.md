# Energy Dashboard — React + Vite + Tailwind

A modern, responsive **Energy Dashboard** starter built with **React (hooks)**, **Vite**, **Tailwind CSS**, **Recharts**, and **lucide-react**. It ships with clean layout components, dummy data, and a simple chart — perfect as a base to plug real APIs later.

---

## ✨ What’s Inside
- **Responsive layout** (mobile / tablet / desktop)
- **Sidebar** navigation, **header** with icons
- **Metric cards** for key KPIs
- **Usage chart** (dummy data via Recharts)
- **Utility-first styling** with Tailwind
- **Clean, commented code** ready to extend

---

## 🚀 Quick Start
```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Open in browser
# Vite default: http://localhost:5173
```
Build & preview:
```bash
npm run build
npm run preview
```

---

## 🧱 Project Structure
```
src/
  App.jsx                 # Layout composition
  index.css               # Tailwind entry
  main.jsx                # App bootstrap
  components/
    Header.jsx            # Top bar with title & icons
    Sidebar.jsx           # Left nav (responsive)
    MetricCard.jsx        # KPI card component
    UsageChart.jsx        # Recharts area chart (dummy data)
tailwind.config.js        # Tailwind setup
postcss.config.js         # PostCSS setup
vite.config.js            # Vite config
```
> All components are functional and use React hooks. Styling favors small, composable Tailwind utilities.

---

## 🛠️ Customize
- **Colors / theme:** edit `tailwind.config.js` (`theme.extend.colors.brand`)  
- **Dummy data:** replace array in `UsageChart.jsx` and metric objects in `App.jsx`  
- **Icons:** swap lucide icons in `Header.jsx` / `Sidebar.jsx`  
- **Charts:** replace Recharts with your preferred lib (Chart.js, ECharts, etc.)

Example — updating metric cards (in `App.jsx`):
```js
const metrics = [
  { label: 'Current Power', value: '3.4 kW', delta: '+0.2 kW vs last hour' },
  { label: 'Daily Usage', value: '18.6 kWh', delta: '-1.3 kWh vs yesterday' },
  // add/remove items as needed
];
```

---

## ♿ Accessibility & UX
- Sufficient color contrast in dark theme
- Focusable button targets and semantic headings
- Keyboard-friendly components (no custom tab traps)

---

## 📦 Scripts
- `dev` — start Vite dev server
- `build` — production build
- `preview` — preview production build

---

## 🗂️ Tech Stack
- **React 18** + **Vite**
- **Tailwind CSS 3**
- **Recharts** (charts)
- **lucide-react** (icons)

---

## 🔌 Next Steps (suggestions)
- Add API integration & data fetching (React Query / SWR)
- Global state (Zustand, Jotai, or Redux Toolkit)
- Light/Dark toggle & theme persistence
- Basic auth & protected routes
- E2E tests (Playwright) and unit tests (Vitest + Testing Library)

---

## 📝 License
MIT — use freely in commercial or personal projects.
