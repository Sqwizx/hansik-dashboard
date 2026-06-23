import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import KPICard from '../components/KPICard'
import RevenueChart from '../components/RevenueChart'
import TopDishesPanel from '../components/TopDishesPanel'
import LocationPanel from '../components/LocationPanel'
import HeatmapPanel from '../components/HeatmapPanel'
import OrderFeed from '../components/OrderFeed'
import NotificationDrawer from '../components/NotificationDrawer'
import { TrendingUp, Users, DollarSign, Star, UserPlus, Leaf } from 'lucide-react'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notifOpen, setNotifOpen] = useState(false)

  const kpis = [
    { label: 'Total Revenue', value: '₩847.2M', change: '+12.4%', positive: true, sub: 'This month', icon: DollarSign },
    { label: 'Total Covers', value: '18,430', change: '+8.1%', positive: true, sub: 'All outlets', icon: Users },
    { label: 'Avg Spend / Cover', value: '₩45,900', change: '+3.2%', positive: true, sub: 'Per person', icon: TrendingUp },
    { label: 'Customer Rating', value: '4.7 / 5', change: '+0.2', positive: true, sub: 'All outlets avg', icon: Star },
    { label: 'New Members', value: '842', change: '+22%', positive: true, sub: 'This month', icon: UserPlus },
    { label: 'Food Waste', value: '4.2%', change: '-1.1%', positive: true, sub: 'Down from 5.3%', icon: Leaf },
  ]

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0B0E14', fontFamily: 'Inter, sans-serif' }}>
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />

      <div className="flex-1 flex flex-col overflow-hidden transition-all duration-300" style={{ marginLeft: sidebarOpen ? '240px' : '64px' }}>
        <Header onNotifClick={() => setNotifOpen(true)} />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* KPI Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpis.map((kpi, i) => (
              <KPICard key={i} {...kpi} delay={i * 0.08} />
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
        </main>
      </div>

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  )
}
