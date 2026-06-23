import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { heatmapData } from '../data/mockData'

function getColor(value: number) {
  if (value < 20) return 'rgba(220,38,38,0.05)'
  if (value < 40) return 'rgba(220,38,38,0.2)'
  if (value < 60) return 'rgba(220,38,38,0.4)'
  if (value < 80) return 'rgba(220,38,38,0.65)'
  return 'rgba(220,38,38,0.9)'
}

export default function HeatmapPanel() {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cells = gridRef.current?.querySelectorAll('.heatmap-cell')
    if (!cells) return
    gsap.from(cells, {
      opacity: 0,
      scale: 0.5,
      duration: 0.4,
      stagger: { amount: 0.8, from: 'start' },
      ease: 'power2.out',
    })
  }, [])

  const hours = heatmapData[0].hours.map(h => h.hour)

  return (
    <div className="rounded-xl p-5" style={{ background: '#161B27', border: '1px solid #1F2937' }}>
      <h3 className="text-sm font-semibold text-white mb-1">Reservation Heatmap</h3>
      <p className="text-xs mb-5" style={{ color: 'rgba(229,231,235,0.4)' }}>Peak hours by day of week</p>

      <div ref={gridRef}>
        {/* Header row */}
        <div className="flex gap-1 mb-1 pl-10">
          {hours.map(h => (
            <div key={h} className="flex-1 text-center text-[9px]" style={{ color: 'rgba(229,231,235,0.35)' }}>
              {h}
            </div>
          ))}
        </div>
        {/* Grid */}
        {heatmapData.map((dayData) => (
          <div key={dayData.day} className="flex items-center gap-1 mb-1">
            <div className="w-8 text-[10px] text-right pr-1 shrink-0" style={{ color: 'rgba(229,231,235,0.4)' }}>{dayData.day}</div>
            {dayData.hours.map((h) => (
              <div
                key={h.hour}
                className="heatmap-cell flex-1 h-5 rounded-sm cursor-pointer transition-transform hover:scale-110"
                style={{ background: getColor(h.value) }}
                title={`${dayData.day} ${h.hour}: ${h.value}% occupancy`}
              />
            ))}
          </div>
        ))}
        {/* Legend */}
        <div className="flex items-center justify-end gap-2 mt-3">
          <span className="text-[10px]" style={{ color: 'rgba(229,231,235,0.35)' }}>Low</span>
          {[0.05, 0.2, 0.4, 0.65, 0.9].map(o => (
            <div key={o} className="w-4 h-3 rounded-sm" style={{ background: `rgba(220,38,38,${o})` }} />
          ))}
          <span className="text-[10px]" style={{ color: 'rgba(229,231,235,0.35)' }}>High</span>
        </div>
      </div>
    </div>
  )
}
