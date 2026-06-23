import { useState, useRef, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { gsap } from 'gsap'
import { revenueData } from '../data/mockData'

type Period = 'daily' | 'weekly' | 'monthly'

export default function RevenueChart() {
  const [period, setPeriod] = useState<Period>('monthly')
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.from(containerRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: 'power3.out',
    })
  }, [period])

  const data = revenueData[period]

  const formatRevenue = (v: number) => `₩${(v / 1000000).toFixed(0)}M`

  return (
    <div ref={containerRef} className="rounded-xl p-5" style={{ background: '#161B27', border: '1px solid #1F2937' }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-white">Revenue Overview</h3>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>All outlets combined</p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: '#0B0E14' }}>
          {(['daily', 'weekly', 'monthly'] as Period[]).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-3 py-1 rounded text-xs font-medium capitalize transition-all"
              style={{
                background: period === p ? '#DC2626' : 'transparent',
                color: period === p ? '#fff' : 'rgba(229,231,235,0.4)',
              }}
            >
              {p === 'monthly' ? 'Monthly' : p === 'weekly' ? 'Weekly' : 'Daily'}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatRevenue} tick={{ fontSize: 11, fill: 'rgba(229,231,235,0.4)' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: '#1F2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: '#E5E7EB' }}
            formatter={(v: unknown) => [formatRevenue(Number(v)), 'Revenue']}
          />
          <Area type="monotone" dataKey="revenue" stroke="#DC2626" strokeWidth={2} fill="url(#revenueGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
