import HeatmapPanel from '../components/HeatmapPanel'
import { Calendar, Users, Clock, TrendingUp } from 'lucide-react'

const upcomingReservations = [
  { id: 'R-4201', name: 'Kim Soo-hyun', outlet: 'Gangnam', date: 'Today', time: '7:00 PM', covers: 4, status: 'Confirmed' },
  { id: 'R-4202', name: 'Park Ji-young', outlet: 'Itaewon', date: 'Today', time: '7:30 PM', covers: 2, status: 'Confirmed' },
  { id: 'R-4203', name: 'Lee Min-ho', outlet: 'Hongdae', date: 'Today', time: '8:00 PM', covers: 6, status: 'Pending' },
  { id: 'R-4204', name: 'Choi Yeon-jin', outlet: 'Gangnam', date: 'Today', time: '8:30 PM', covers: 3, status: 'Confirmed' },
  { id: 'R-4205', name: 'Jung Hae-in', outlet: 'Sinchon', date: 'Tomorrow', time: '6:30 PM', covers: 5, status: 'Confirmed' },
  { id: 'R-4206', name: 'Han So-hee', outlet: 'Mapo', date: 'Tomorrow', time: '7:00 PM', covers: 2, status: 'Pending' },
  { id: 'R-4207', name: 'Hyun Bin', outlet: 'Gangnam', date: 'Tomorrow', time: '8:00 PM', covers: 8, status: 'Confirmed' },
  { id: 'R-4208', name: 'Son Ye-jin', outlet: 'Itaewon', date: 'Jun 25', time: '7:30 PM', covers: 4, status: 'Confirmed' },
]

const statusColors: Record<string, string> = {
  Confirmed: '#16A34A',
  Pending: '#D4A017',
  Cancelled: '#DC2626',
}

export default function Reservations() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Management</p>
        <h1 className="text-2xl font-bold text-white">Reservations</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>All outlets · This week</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total This Week', value: '284', icon: Calendar, change: '+14%' },
          { label: 'Avg Occupancy', value: '78%', icon: TrendingUp, change: '+3%' },
          { label: 'Peak Time', value: '7–9 PM', icon: Clock, change: 'Fri & Sat' },
          { label: 'Avg Party Size', value: '3.8', icon: Users, change: '+0.2 vs last wk' },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} className="glass-card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: 'rgba(229,231,235,0.5)' }}>{item.label}</span>
                <div className="p-1.5 rounded-lg" style={{ background: 'rgba(220,38,38,0.1)' }}>
                  <Icon size={14} style={{ color: '#DC2626' }} />
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="text-xs font-semibold" style={{ color: '#16A34A' }}>{item.change}</div>
            </div>
          )
        })}
      </div>

      {/* Heatmap */}
      <HeatmapPanel />

      {/* Upcoming Reservations Table */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-white">Upcoming Reservations</h3>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>Next 3 days · All outlets</p>
          </div>
          <span className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(220,38,38,0.1)', color: '#DC2626' }}>
            {upcomingReservations.length} bookings
          </span>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-6 gap-4 px-3 mb-2">
          {['Booking ID', 'Guest Name', 'Outlet', 'Date & Time', 'Covers', 'Status'].map(h => (
            <div key={h} className="text-[10px] uppercase tracking-wider" style={{ color: 'rgba(229,231,235,0.35)' }}>{h}</div>
          ))}
        </div>

        <div className="space-y-1">
          {upcomingReservations.map(r => (
            <div
              key={r.id}
              className="grid grid-cols-6 gap-4 px-3 py-2.5 rounded-lg items-center"
              style={{ background: 'rgba(255,255,255,0.025)' }}
            >
              <div className="text-xs font-mono font-semibold" style={{ color: '#DC2626' }}>{r.id}</div>
              <div className="text-xs font-medium text-white">{r.name}</div>
              <div className="text-xs" style={{ color: 'rgba(229,231,235,0.6)' }}>{r.outlet}</div>
              <div className="text-xs text-white">{r.date} · {r.time}</div>
              <div className="text-xs text-white">{r.covers} pax</div>
              <div>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                  style={{ background: `${statusColors[r.status]}22`, color: statusColors[r.status] }}
                >
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
