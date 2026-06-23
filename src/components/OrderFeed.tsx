import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { recentOrders } from '../data/mockData'

const statusColors: Record<string, string> = {
  'Completed': '#16A34A',
  'In Progress': '#D4A017',
  'Cancelled': '#DC2626',
}

export default function OrderFeed() {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items = listRef.current?.children
    if (!items) return
    gsap.from(items, {
      x: -30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power3.out',
    })
  }, [])

  return (
    <div className="rounded-xl p-5" style={{ background: '#161B27', border: '1px solid #1F2937' }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-white">Recent Orders</h3>
          <p className="text-xs" style={{ color: 'rgba(229,231,235,0.4)' }}>All outlets · Live feed</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#16A34A' }} />
          <span className="text-xs" style={{ color: '#16A34A' }}>Live</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4 mb-2 px-2">
        {['Order ID', 'Table', 'Outlet', 'Items', 'Total'].map(h => (
          <div key={h} className="text-[10px] uppercase tracking-wider" style={{ color: 'rgba(229,231,235,0.35)' }}>{h}</div>
        ))}
      </div>
      <div ref={listRef} className="space-y-1">
        {recentOrders.map(order => (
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
  )
}
