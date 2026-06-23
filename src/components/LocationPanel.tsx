import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { locations } from '../data/mockData'

export default function LocationPanel() {
  const [selected, setSelected] = useState<number | null>(null)
  const bubblesRef = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    gsap.from(bubblesRef.current.filter(Boolean), {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    })
  }, [])

  const maxRevenue = Math.max(...locations.map(l => l.revenue))

  return (
    <div className="rounded-xl p-5" style={{ background: '#161B27', border: '1px solid #1F2937' }}>
      <h3 className="text-sm font-semibold text-white mb-1">Location Performance</h3>
      <p className="text-xs mb-5" style={{ color: 'rgba(229,231,235,0.4)' }}>Click outlet to view details</p>

      {/* Bubble chart */}
      <div className="relative h-48 mb-5">
        {locations.map((loc, i) => {
          const size = 40 + (loc.revenue / maxRevenue) * 60
          const positions = [
            { left: '10%', top: '20%' }, { left: '35%', top: '50%' }, { left: '60%', top: '15%' },
            { left: '75%', top: '55%' }, { left: '45%', top: '10%' }
          ]
          return (
            <button
              key={loc.id}
              ref={(el) => { if (el) bubblesRef.current[i] = el }}
              onClick={() => setSelected(selected === loc.id ? null : loc.id)}
              className="absolute rounded-full flex items-center justify-center text-[10px] font-bold text-white transition-all duration-200"
              style={{
                width: size,
                height: size,
                left: positions[i].left,
                top: positions[i].top,
                transform: 'translate(-50%, -50%)',
                background: selected === loc.id ? '#DC2626' : 'rgba(220,38,38,0.5)',
                border: selected === loc.id ? '2px solid #DC2626' : '2px solid rgba(220,38,38,0.3)',
                boxShadow: selected === loc.id ? '0 0 20px rgba(220,38,38,0.4)' : 'none',
              }}
            >
              {loc.name.substring(0, 3)}
            </button>
          )
        })}
      </div>

      {/* Location list */}
      <div className="space-y-2">
        {locations.map(loc => (
          <div
            key={loc.id}
            className="flex items-center justify-between py-2 px-3 rounded-lg cursor-pointer transition-colors"
            style={{ background: selected === loc.id ? 'rgba(220,38,38,0.1)' : 'rgba(255,255,255,0.03)' }}
            onClick={() => setSelected(selected === loc.id ? null : loc.id)}
          >
            <div>
              <div className="text-sm font-semibold text-white">{loc.name}</div>
              <div className="text-[11px]" style={{ color: 'rgba(229,231,235,0.4)' }}>{loc.district}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-white">₩{(loc.revenue / 1000000).toFixed(0)}M</div>
              <div className="text-[11px]" style={{ color: loc.tableUtilization > 80 ? '#16A34A' : '#D4A017' }}>
                {loc.tableUtilization}% utilization
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
