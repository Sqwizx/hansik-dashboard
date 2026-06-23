import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import TopDishesPanel from '../components/TopDishesPanel'
import LocationPanel from '../components/LocationPanel'
import HeatmapPanel from '../components/HeatmapPanel'
import OrderFeed from '../components/OrderFeed'
import { TrendingUp, Users, DollarSign, Star, UserPlus, Leaf } from 'lucide-react'

const kpis = [
  { label: 'Total Revenue', value: '₩847.2M', change: '+12.4%', positive: true, sub: 'This month', icon: DollarSign },
  { label: 'Total Covers', value: '18,430', change: '+8.1%', positive: true, sub: 'All outlets', icon: Users },
  { label: 'Avg Spend / Cover', value: '₩45,900', change: '+3.2%', positive: true, sub: 'Per person', icon: TrendingUp },
  { label: 'Customer Rating', value: '4.7 / 5', change: '+0.2', positive: true, sub: 'All outlets avg', icon: Star },
  { label: 'New Members', value: '842', change: '+22%', positive: true, sub: 'This month', icon: UserPlus },
  { label: 'Food Waste', value: '4.2%', change: '-1.1%', positive: true, sub: 'Down from 5.3%', icon: Leaf },
]

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Hero Banner */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{ minHeight: 160 }}
      >
        <img
          src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1600&q=80"
          alt="Korean restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(11,14,20,0.92) 0%, rgba(11,14,20,0.6) 60%, rgba(11,14,20,0.2) 100%)' }} />
        <div className="relative z-10 p-8">
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Hansik Group · June 2026</p>
          <h1 className="text-2xl font-bold text-white mb-1">Dashboard Overview</h1>
          <p className="text-sm" style={{ color: 'rgba(229,231,235,0.55)' }}>All 5 outlets · Real-time analytics</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, i) => (
          <KPICard key={i} {...kpi} delay={i * 0.08} glass />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <TopDishesPanel />
        </div>
      </div>

      {/* Location + Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LocationPanel />
        <HeatmapPanel />
      </div>

      {/* Order Feed */}
      <OrderFeed />
    </div>
  )
}
