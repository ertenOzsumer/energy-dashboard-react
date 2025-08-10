import React from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

// Dummy daily data (kWh) for the chart
const data = [
  { day: 'Mon', kwh: 14.2 },
  { day: 'Tue', kwh: 16.8 },
  { day: 'Wed', kwh: 12.5 },
  { day: 'Thu', kwh: 18.1 },
  { day: 'Fri', kwh: 19.4 },
  { day: 'Sat', kwh: 10.3 },
  { day: 'Sun', kwh: 11.7 },
]

export default function UsageChart() {
  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="kwh" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="day" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background:'#0f172a', border:'1px solid #1f2937', borderRadius: '12px', color:'#e2e8f0' }}/>
          <Area type="monotone" dataKey="kwh" stroke="#22d3ee" fillOpacity={1} fill="url(#kwh)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
