import { Bell, Search } from 'lucide-react'

interface HeaderProps {
  onNotifClick: () => void
}

export default function Header({ onNotifClick }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4" style={{ background: '#161B27', borderBottom: '1px solid #1F2937', minHeight: 72 }}>
      <div>
        <h1 className="text-lg font-bold text-white">Dashboard Overview</h1>
        <p className="text-xs" style={{ color: 'rgba(229,231,235,0.4)' }}>June 2026 · All Outlets</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: '#0B0E14', border: '1px solid #1F2937' }}>
          <Search size={14} style={{ color: 'rgba(229,231,235,0.4)' }} />
          <input
            placeholder="Search..."
            className="bg-transparent text-sm outline-none w-32"
            style={{ color: '#E5E7EB' }}
          />
        </div>
        <button
          onClick={onNotifClick}
          className="relative p-2 rounded-lg transition-colors hover:bg-white/5"
          style={{ color: 'rgba(229,231,235,0.6)' }}
        >
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#DC2626' }} />
        </button>
      </div>
    </header>
  )
}
