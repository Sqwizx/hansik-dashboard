import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import type { LucideIcon } from 'lucide-react'

interface KPICardProps {
  label: string
  value: string
  change: string
  positive: boolean
  sub: string
  icon: LucideIcon
  delay?: number
  glass?: boolean
}

export default function KPICard({ label, value, change, positive, sub, icon: Icon, delay = 0, glass = false }: KPICardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.from(cardRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      delay,
      ease: 'power3.out',
    })
  }, [delay])

  return (
    <div
      ref={cardRef}
      className="rounded-xl p-4 flex flex-col gap-3"
      style={
        glass
          ? {
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }
          : { background: '#161B27', border: '1px solid #1F2937' }
      }
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium" style={{ color: 'rgba(229,231,235,0.5)' }}>{label}</span>
        <div className="p-1.5 rounded-lg" style={{ background: 'rgba(220,38,38,0.1)' }}>
          <Icon size={14} style={{ color: '#DC2626' }} />
        </div>
      </div>
      <div className="text-xl font-bold text-white leading-none">{value}</div>
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold" style={{ color: positive ? '#16A34A' : '#DC2626' }}>
          {change}
        </span>
        <span className="text-[10px]" style={{ color: 'rgba(229,231,235,0.35)' }}>{sub}</span>
      </div>
    </div>
  )
}
