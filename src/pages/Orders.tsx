import { useState } from 'react'
import OrderFeed from '../components/OrderFeed'
import { ShoppingBag, CheckCircle, Clock, XCircle } from 'lucide-react'
import { recentOrders } from '../data/mockData'

const stats = [
  { label: 'Total Orders Today', value: '247', icon: ShoppingBag, change: '+18 vs yesterday', color: '#DC2626' },
  { label: 'Completed', value: '198', icon: CheckCircle, change: '80.2% completion rate', color: '#16A34A' },
  { label: 'In Progress', value: '34', icon: Clock, change: 'Avg 22 min wait', color: '#D4A017' },
  { label: 'Cancelled', value: '15', icon: XCircle, change: '6.1% cancellation rate', color: '#EF4444' },
]

const filters = ['All', 'Completed', 'In Progress', 'Cancelled']

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = recentOrders.filter(o => activeFilter === 'All' || o.status === activeFilter)

  const statusColors: Record<string, string> = {
    'Completed': '#16A34A',
    'In Progress': '#D4A017',
    'Cancelled': '#DC2626',
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Management</p>
        <h1 className="text-2xl font-bold text-white">Order Management</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>All outlets · Live feed</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="glass-card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: 'rgba(229,231,235,0.5)' }}>{s.label}</span>
                <div className="p-1.5 rounded-lg" style={{ background: `${s.color}18` }}>
                  <Icon size={14} style={{ color: s.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs" style={{ color: 'rgba(229,231,235,0.4)' }}>{s.change}</div>
            </div>
          )
        })}
      </div>

      {/* Filter buttons + filtered table */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-white">Order Feed</h3>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>All outlets · Real-time</p>
          </div>
          <div className="flex gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: activeFilter === f ? '#DC2626' : 'rgba(255,255,255,0.05)',
                  color: activeFilter === f ? '#fff' : 'rgba(229,231,235,0.5)',
                  border: '1px solid',
                  borderColor: activeFilter === f ? '#DC2626' : 'rgba(255,255,255,0.08)',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-5 gap-4 mb-2 px-2">
          {['Order ID', 'Table', 'Outlet', 'Items', 'Total'].map(h => (
            <div key={h} className="text-[10px] uppercase tracking-wider" style={{ color: 'rgba(229,231,235,0.35)' }}>{h}</div>
          ))}
        </div>
        <div className="space-y-1">
          {filtered.map(order => (
            <div
              key={order.id}
              className="grid grid-cols-5 gap-4 px-2 py-2.5 rounded-lg items-center"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="text-xs font-mono font-semibold" style={{ color: '#DC2626' }}>{order.id}</div>
              <div className="text-xs text-white">{order.table}</div>
              <div className="text-xs" style={{ color: 'rgba(229,231,235,0.6)' }}>{order.outlet}</div>
              <div className="text-xs truncate" style={{ color: 'rgba(229,231,235,0.5)' }}>{order.items}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">₩{order.total.toLocaleString()}</span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                  style={{ background: `${statusColors[order.status]}22`, color: statusColors[order.status] }}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live feed component */}
      <OrderFeed />
    </div>
  )
}
