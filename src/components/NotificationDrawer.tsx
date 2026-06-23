import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { X, AlertTriangle, CheckCircle, Info, Bell } from 'lucide-react'

const notifications = [
  { id: 1, type: 'warning', title: 'Low Stock Alert', message: 'Wagyu beef at Gangnam outlet is below 20% threshold.', time: '5 min ago', icon: AlertTriangle, color: '#D4A017' },
  { id: 2, type: 'success', title: 'Sales Target Reached', message: 'Itaewon outlet hit ₩180M monthly target — 2 days early!', time: '1 hr ago', icon: CheckCircle, color: '#16A34A' },
  { id: 3, type: 'info', title: 'New Reservation Block', message: '48 covers booked for corporate event at Hongdae on July 10.', time: '3 hr ago', icon: Info, color: '#38BDF8' },
  { id: 4, type: 'warning', title: 'Staff Shortage', message: 'Mapo outlet has 3 staff call-outs for Saturday evening shift.', time: '5 hr ago', icon: AlertTriangle, color: '#D4A017' },
  { id: 5, type: 'info', title: 'System Update', message: 'POS system at Sinchon will undergo maintenance Sunday 2-4am.', time: 'Yesterday', icon: Bell, color: 'rgba(229,231,235,0.5)' },
]

interface NotificationDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function NotificationDrawer({ isOpen, onClose }: NotificationDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      gsap.to(drawerRef.current, { x: 0, duration: 0.35, ease: 'power3.out' })
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.2, pointerEvents: 'auto' })
    } else {
      gsap.to(drawerRef.current, { x: 400, duration: 0.3, ease: 'power3.in' })
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.2, pointerEvents: 'none' })
    }
  }, [isOpen])

  return (
    <>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(0,0,0,0.5)', opacity: 0, pointerEvents: 'none' }}
        onClick={onClose}
      />
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{ width: 380, background: '#161B27', borderLeft: '1px solid #1F2937', transform: 'translateX(400px)' }}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #1F2937' }}>
          <div>
            <h3 className="text-sm font-semibold text-white">Notifications</h3>
            <p className="text-xs" style={{ color: 'rgba(229,231,235,0.4)' }}>{notifications.length} new alerts</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded transition-colors hover:bg-white/5" style={{ color: 'rgba(229,231,235,0.5)' }}>
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map(n => {
            const Icon = n.icon
            return (
              <div key={n.id} className="flex gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center" style={{ background: `${n.color}20` }}>
                  <Icon size={14} style={{ color: n.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white mb-0.5">{n.title}</div>
                  <div className="text-[11px] leading-relaxed" style={{ color: 'rgba(229,231,235,0.5)' }}>{n.message}</div>
                  <div className="text-[10px] mt-1.5" style={{ color: 'rgba(229,231,235,0.3)' }}>{n.time}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
