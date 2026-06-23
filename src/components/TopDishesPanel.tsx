import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { topDishes } from '../data/mockData'

const categories = ['All', 'Meat', 'Rice', 'Sides', 'Drinks']

export default function TopDishesPanel() {
  const [activeCategory, setActiveCategory] = useState('All')
  const barsRef = useRef<HTMLDivElement>(null)

  const filtered = topDishes.filter(d => activeCategory === 'All' || d.category === activeCategory)

  useEffect(() => {
    const bars = barsRef.current?.querySelectorAll('.dish-bar')
    if (!bars) return
    gsap.fromTo(bars, { width: 0 }, { width: 'var(--bar-width)', duration: 0.8, stagger: 0.06, ease: 'power3.out' })
  }, [activeCategory])

  return (
    <div className="rounded-xl p-5 h-full" style={{ background: '#161B27', border: '1px solid #1F2937' }}>
      <h3 className="text-sm font-semibold text-white mb-1">Top Menu Items</h3>
      <div className="flex gap-1 flex-wrap mb-4 mt-3">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className="px-2 py-0.5 rounded text-[11px] font-medium transition-all"
            style={{
              background: activeCategory === c ? '#DC2626' : 'rgba(255,255,255,0.05)',
              color: activeCategory === c ? '#fff' : 'rgba(229,231,235,0.5)',
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div ref={barsRef} className="space-y-3">
        {filtered.map((dish, i) => {
          const maxOrders = topDishes[0].orders
          const barPct = `${(dish.orders / maxOrders) * 100}%`
          return (
            <div key={dish.rank}>
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold w-4" style={{ color: i < 3 ? '#D4A017' : 'rgba(229,231,235,0.4)' }}>
                    {dish.rank}
                  </span>
                  <span className="text-[12px] text-white">{dish.name}</span>
                </div>
                <span className="text-[11px] font-semibold" style={{ color: dish.trend > 0 ? '#16A34A' : dish.trend < 0 ? '#DC2626' : 'rgba(229,231,235,0.4)' }}>
                  {dish.trend > 0 ? `+${dish.trend}%` : dish.trend < 0 ? `${dish.trend}%` : '—'}
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div
                  className="dish-bar h-full rounded-full"
                  style={{ '--bar-width': barPct, width: 0, background: i < 3 ? '#DC2626' : '#374151' } as React.CSSProperties}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
