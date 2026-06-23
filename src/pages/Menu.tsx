import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { topDishes } from '../data/mockData'

const categoryData = [
  { name: 'Meat', value: 12373, color: '#DC2626' },
  { name: 'Rice', value: 2910, color: '#D4A017' },
  { name: 'Sides', value: 4720, color: '#16A34A' },
  { name: 'Drinks', value: 20410, color: '#3B82F6' },
]

const featuredDishes = [
  { name: 'Samgyeopsal Premium', desc: 'Grilled pork belly with garlic & kimchi', img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80', tag: '#1 Bestseller' },
  { name: 'Bulgogi Wagyu', desc: 'Premium wagyu beef marinated in soy & pear', img: 'https://images.unsplash.com/photo-1602030638412-bb8dcc0bc8b0?w=400&q=80', tag: 'Top Revenue' },
  { name: 'Bibimbap Stone Pot', desc: 'Mixed rice with assorted toppings in hot stone pot', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80', tag: 'Fan Favourite' },
  { name: 'Seafood Pajeon', desc: 'Crispy Korean pancake with mixed seafood', img: 'https://images.unsplash.com/photo-1632688254009-f03f3a2d6a5e?w=400&q=80', tag: 'Chef Special' },
]

const barData = topDishes.slice(0, 6).map(d => ({ name: d.name.split(' ')[0], orders: d.orders }))

export default function Menu() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Analytics</p>
        <h1 className="text-2xl font-bold text-white">Menu Performance</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>Top dishes & category breakdown · June 2026</p>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Horizontal bar chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-sm font-semibold text-white mb-1">Top Dishes by Orders</h3>
          <p className="text-xs mb-5" style={{ color: 'rgba(229,231,235,0.4)' }}>Month-to-date orders across all outlets</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.6)' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip
                contentStyle={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
                formatter={(v: unknown) => [v, 'Orders']}
              />
              <Bar dataKey="orders" fill="#DC2626" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-white mb-1">Category Breakdown</h3>
          <p className="text-xs mb-4" style={{ color: 'rgba(229,231,235,0.4)' }}>Orders by category</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
                formatter={(v: unknown) => [v, 'Orders']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryData.map(c => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.color }} />
                  <span className="text-xs text-white">{c.name}</span>
                </div>
                <span className="text-xs font-semibold" style={{ color: 'rgba(229,231,235,0.6)' }}>{c.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured dishes grid */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-4">Featured Dishes</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredDishes.map((dish) => (
            <div key={dish.name} className="glass-card overflow-hidden group cursor-pointer">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,14,20,0.85) 0%, rgba(11,14,20,0.1) 60%)' }} />
                <span
                  className="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded"
                  style={{ background: '#DC2626', color: '#fff' }}
                >
                  {dish.tag}
                </span>
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-white leading-tight">{dish.name}</div>
                <div className="text-[11px] mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>{dish.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
