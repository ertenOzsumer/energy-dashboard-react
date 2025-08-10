import React from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import MetricCard from './components/MetricCard'
import UsageChart from './components/UsageChart'

export default function App() {
  // Dummy/static metrics for the layout:
  const metrics = [
    { label: 'Current Power', value: '3.4 kW', delta: '+0.2 kW vs last hour' },
    { label: 'Daily Usage', value: '18.6 kWh', delta: '-1.3 kWh vs yesterday' },
    { label: 'Weekly Usage', value: '124 kWh', delta: '+4 kWh vs last week' },
    { label: 'Monthly Cost', value: '€86.40', delta: '+€3.20 vs last month' },
  ]

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr]">
      <Sidebar />

      <main className="flex flex-col">
        <Header />

        <section className="p-4 md:p-6 space-y-6">
          {/* Overview cards */}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((m, i) => (
              <MetricCard key={i} label={m.label} value={m.value} delta={m.delta} />
            ))}
          </div>

          {/* Chart + right side KPIs */}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="card lg:col-span-2">
              <h3 className="text-lg font-semibold mb-3">Energy Usage Overview</h3>
              <UsageChart />
            </div>

            <div className="space-y-4">
              <div className="card">
                <h3 className="text-lg font-semibold mb-3">Quick Filters</h3>
                <div className="flex flex-wrap gap-2">
                  <button className="badge">Daily</button>
                  <button className="badge">Weekly</button>
                  <button className="badge">Monthly</button>
                </div>
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Targets</h3>
                <ul className="text-sm text-slate-300 list-disc pl-5 space-y-1">
                  <li>Keep daily usage under <span className="font-semibold">20 kWh</span></li>
                  <li>Reduce peak hours by <span className="font-semibold">10%</span></li>
                  <li>Shift heavy loads to off-peak</li>
                </ul>
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Tips</h3>
                <ul className="text-sm text-slate-300 list-disc pl-5 space-y-1">
                  <li>Schedule EV charging after 22:00</li>
                  <li>Use eco mode on HVAC</li>
                  <li>Enable appliance standby cut-off</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
