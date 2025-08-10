import React from 'react'
import { Battery, Home, LineChart, Settings } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col bg-slate-950 border-r border-slate-800">
      <div className="h-16 flex items-center gap-2 px-4 border-b border-slate-800">
        <Battery size={20} className="text-brand" />
        <span className="font-semibold">Energy</span>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        <a className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-900" href="#">
          <Home size={18} /> <span>Overview</span>
        </a>
        <a className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-900" href="#">
          <LineChart size={18} /> <span>Analytics</span>
        </a>
        <a className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-900" href="#">
          <Settings size={18} /> <span>Settings</span>
        </a>
      </nav>

      <div className="p-3 text-xs text-slate-400 border-t border-slate-800">v0.1</div>
    </aside>
  )
}
