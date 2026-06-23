import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { DollarSign, TrendingUp, Calendar, Award } from 'lucide-react'
import { revenueData, locations } from '../data/mockData'

const kpis = [
  { label: 'Total Revenue', value: '₩847.2M', change: '+12.4%', positive: true, icon: DollarSign },
  { label: 'Revenue Growth', value: '+12.4%', change: 'vs Last Month', positive: true, icon: TrendingUp },
  { label: 'Avg Daily Revenue', value: '₩28.2M', change: '+5.1%', positive: true, icon: Calendar },
  { label: 'Best Month', value: 'June', value2: '₩847M', positive: true, icon: Award },
]

const locationRevenue = locations.map(l => ({
  name: l.name,
  revenue: Math.round(l.revenue / 1000000),
}))

const formatM = (v: number) => `₩${v}M`

export default function Revenue() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Analytics</p>
        <h1 className="text-2xl font-bold text-white">Revenue Analytics</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>All outlets · June 2026</p>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon
          return (
            <div key={i} className="glass-card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: 'rgba(229,231,235,0.5)' }}>{kpi.label}</span>
                <div className="p-1.5 rounded-lg" style={{ background: 'rgba(220,38,38,0.1)' }}>
                  <Icon size={14} style={{ color: '#DC2626' }} />
                </div>
              </div>
              <div className="text-xl font-bold text-white leading-none">{kpi.value}</div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: kpi.positive ? '#16A34A' : '#DC2626' }}>
                  {kpi.change}
                </span>
                {kpi.value2 && (
                  <span className="text-xs font-bold text-white">{kpi.value2}</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Large Area Chart */}
      <div className="glass-card p-6">
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-white">Monthly Revenue Trend</h3>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>All outlets combined · Jan – Jun 2026</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={revenueData.monthly} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DC2626" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v: number) => `₩${(v / 1000000).toFixed(0)}M`} tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
              labelStyle={{ color: '#E5E7EB' }}
              formatter={(v: unknown) => [`₩${(Number(v) / 1000000).toFixed(1)}M`, 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#DC2626" strokeWidth={2.5} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Location Bar Chart */}
      <div className="glass-card p-6">
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-white">Revenue by Location</h3>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>Month-to-date · June 2026</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={locationRevenue} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
            <XAxis type="number" tickFormatter={formatM} tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.6)' }} axisLine={false} tickLine={false} width={60} />
            <Tooltip
              contentStyle={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
              formatter={(v: unknown) => [`₩${v}M`, 'Revenue']}
            />
            <Bar dataKey="revenue" fill="#DC2626" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
