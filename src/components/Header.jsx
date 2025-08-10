import React from 'react'
import { Bell, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-slate-800 bg-slate-950/60 backdrop-blur">
      <h1 className="text-xl font-semibold">Energy Dashboard</h1>
      <div className="flex items-center gap-3">
        <button className="relative rounded-xl p-2 hover:bg-slate-900">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-brand"></span>
        </button>
        <button className="rounded-xl p-2 hover:bg-slate-900">
          <User size={18} />
        </button>
      </div>
    </header>
  )
}
