import { locations } from '../data/mockData'
import { Star, Users, DollarSign, BarChart2 } from 'lucide-react'

const locationImages: Record<string, string> = {
  Gangnam: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  Itaewon: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  Hongdae: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  Sinchon: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80',
  Mapo: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80',
}

export default function Locations() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Analytics</p>
        <h1 className="text-2xl font-bold text-white">Location Analytics</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>5 active outlets · June 2026</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Outlets', value: '5', icon: BarChart2 },
          { label: 'Combined Revenue', value: '₩847.2M', icon: DollarSign },
          { label: 'Total Covers', value: '18,430', icon: Users },
          { label: 'Avg Rating', value: '4.7 / 5', icon: Star },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} className="glass-card p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl shrink-0" style={{ background: 'rgba(220,38,38,0.12)' }}>
                <Icon size={18} style={{ color: '#DC2626' }} />
              </div>
              <div>
                <div className="text-xs" style={{ color: 'rgba(229,231,235,0.45)' }}>{item.label}</div>
                <div className="text-lg font-bold text-white">{item.value}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Location cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {locations.map((loc) => (
          <div key={loc.id} className="rounded-xl overflow-hidden group cursor-pointer" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            {/* Image with overlay */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={locationImages[loc.name]}
                alt={loc.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,14,20,0.95) 0%, rgba(11,14,20,0.3) 60%, transparent 100%)' }} />

              {/* Status badge */}
              <div className="absolute top-3 right-3">
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: loc.status === 'Open' ? 'rgba(22,163,74,0.9)' : 'rgba(220,38,38,0.9)', color: '#fff' }}
                >
                  {loc.status}
                </span>
              </div>

              {/* Name overlay */}
              <div className="absolute bottom-3 left-4">
                <div className="text-lg font-bold text-white">{loc.name}</div>
                <div className="text-xs" style={{ color: 'rgba(229,231,235,0.6)' }}>{loc.district}</div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.06)' }}>
              {[
                { label: 'Revenue', value: `₩${(loc.revenue / 1000000).toFixed(0)}M`, icon: DollarSign, color: '#DC2626' },
                { label: 'Covers', value: loc.covers.toLocaleString(), icon: Users, color: '#3B82F6' },
                { label: 'Rating', value: `${loc.rating} / 5`, icon: Star, color: '#D4A017' },
                { label: 'Utilization', value: `${loc.tableUtilization}%`, icon: BarChart2, color: loc.tableUtilization > 80 ? '#16A34A' : '#D4A017' },
              ].map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="px-4 py-3 flex items-center gap-2" style={{ background: '#161B27' }}>
                    <Icon size={13} style={{ color: stat.color }} />
                    <div>
                      <div className="text-[10px]" style={{ color: 'rgba(229,231,235,0.4)' }}>{stat.label}</div>
                      <div className="text-sm font-bold text-white">{stat.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
