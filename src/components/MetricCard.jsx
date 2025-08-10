import React from 'react'

export default function MetricCard({ label, value, delta }) {
  return (
    <div className="card">
      <p className="metric">{label}</p>
      <p className="value mt-1">{value}</p>
      <p className="text-xs text-slate-400 mt-2">{delta}</p>
    </div>
  )
}
