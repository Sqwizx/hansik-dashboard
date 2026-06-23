import { useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { LayoutDashboard, TrendingUp, UtensilsCrossed, MapPin, Calendar, ShoppingBag, Settings, ChevronLeft, ChevronRight } from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: TrendingUp, label: 'Revenue', path: '/revenue' },
  { icon: UtensilsCrossed, label: 'Menu', path: '/menu' },
  { icon: MapPin, label: 'Locations', path: '/locations' },
  { icon: Calendar, label: 'Reservations', path: '/reservations' },
  { icon: ShoppingBag, label: 'Orders', path: '/orders' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    gsap.to(sidebarRef.current, {
      width: isOpen ? 240 : 64,
      duration: 0.35,
      ease: 'power3.inOut',
    })
  }, [isOpen])

  return (
    <div
      ref={sidebarRef}
      className="fixed top-0 left-0 h-full flex flex-col z-40 overflow-hidden"
      style={{ width: 240, background: '#161B27', borderRight: '1px solid #1F2937' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: '1px solid #1F2937', minHeight: 72 }}>
        <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: '#DC2626', color: '#fff' }}>
          韓
        </div>
        <div className={`transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'} whitespace-nowrap`}>
          <div className="text-sm font-bold text-white leading-tight">HANSIK GROUP</div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color: '#D4A017' }}>Analytics</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-hidden">
        {navItems.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path
          return (
            <Link
              key={label}
              to={path}
              className="flex items-center gap-3 px-2 py-2.5 rounded-lg transition-colors duration-150 no-underline"
              style={{
                background: active ? 'rgba(220,38,38,0.15)' : 'transparent',
                color: active ? '#DC2626' : 'rgba(229,231,235,0.5)',
                borderLeft: active ? '2px solid #DC2626' : '2px solid transparent',
              }}
            >
              <Icon size={18} className="shrink-0" />
              <span className={`text-sm font-medium whitespace-nowrap transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
                {label}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* User + Toggle */}
      <div className="p-3" style={{ borderTop: '1px solid #1F2937' }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white" style={{ background: '#1F2937' }}>
            A
          </div>
          <div className={`transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'} whitespace-nowrap`}>
            <div className="text-xs font-semibold text-white">Admin</div>
            <div className="text-[10px]" style={{ color: 'rgba(229,231,235,0.4)' }}>hansikgroup.id</div>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center py-1.5 rounded transition-colors hover:bg-white/5"
          style={{ color: 'rgba(229,231,235,0.4)' }}
        >
          {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
    </div>
  )
}
