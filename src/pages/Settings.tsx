import { useState } from 'react'
import {
  User, Palette, Bell, Download, Camera, Moon, Sun,
  Mail, Lock, Upload, FileText, Check, ChevronRight
} from 'lucide-react'

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className="relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0"
      style={{ background: enabled ? '#DC2626' : 'rgba(255,255,255,0.1)', height: 22, width: 40 }}
    >
      <div
        className="absolute top-0.5 rounded-full transition-transform duration-200"
        style={{
          width: 18,
          height: 18,
          background: '#fff',
          transform: enabled ? 'translateX(20px)' : 'translateX(2px)',
        }}
      />
    </button>
  )
}

const accentColors = ['#DC2626', '#3B82F6', '#16A34A', '#D4A017', '#8B5CF6', '#EC4899']

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true)
  const [accent, setAccent] = useState('#DC2626')
  const [notifs, setNotifs] = useState({
    newOrders: true,
    reservations: true,
    lowStock: false,
    weeklyReport: true,
    systemAlerts: true,
  })

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      {/* Page Header */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#DC2626' }}>Configuration</p>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm mt-1" style={{ color: 'rgba(229,231,235,0.45)' }}>Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <User size={16} style={{ color: '#DC2626' }} />
          <h2 className="text-sm font-semibold text-white">Profile</h2>
        </div>

        {/* Avatar upload */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ background: '#1F2937' }}>
              A
            </div>
            <button
              className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: '#DC2626' }}
            >
              <Camera size={11} color="#fff" />
            </button>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Admin User</div>
            <div className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>hansikgroup.id</div>
            <button className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#DC2626' }}>
              <Upload size={10} />
              Upload new photo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            { label: 'Full Name', placeholder: 'Admin User', icon: User },
            { label: 'Email Address', placeholder: 'admin@hansikgroup.id', icon: Mail },
            { label: 'Password', placeholder: '••••••••••', icon: Lock, type: 'password' },
          ].map(field => {
            const Icon = field.icon
            return (
              <div key={field.label}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'rgba(229,231,235,0.5)' }}>{field.label}</label>
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <Icon size={13} style={{ color: 'rgba(229,231,235,0.3)' }} />
                  <input
                    type={field.type ?? 'text'}
                    defaultValue={field.placeholder}
                    className="flex-1 bg-transparent text-sm outline-none"
                    style={{ color: '#E5E7EB' }}
                  />
                </div>
              </div>
            )
          })}
          <button className="self-start px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-80" style={{ background: '#DC2626' }}>
            Save Profile
          </button>
        </div>
      </div>

      {/* Appearance Section */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <Palette size={16} style={{ color: '#DC2626' }} />
          <h2 className="text-sm font-semibold text-white">Appearance</h2>
        </div>

        <div className="space-y-4">
          {/* Dark/light toggle */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon size={15} style={{ color: '#D4A017' }} /> : <Sun size={15} style={{ color: '#D4A017' }} />}
              <div>
                <div className="text-sm text-white">{darkMode ? 'Dark Mode' : 'Light Mode'}</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>Toggle display theme</div>
              </div>
            </div>
            <Toggle enabled={darkMode} onChange={setDarkMode} />
          </div>

          {/* Accent color */}
          <div className="py-2">
            <div className="text-sm text-white mb-1">Accent Color</div>
            <div className="text-xs mb-3" style={{ color: 'rgba(229,231,235,0.4)' }}>Choose your interface accent color</div>
            <div className="flex gap-2">
              {accentColors.map(color => (
                <button
                  key={color}
                  onClick={() => setAccent(color)}
                  className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                  style={{ background: color, border: accent === color ? '2px solid #fff' : '2px solid transparent' }}
                >
                  {accent === color && <Check size={12} color="#fff" strokeWidth={3} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <Bell size={16} style={{ color: '#DC2626' }} />
          <h2 className="text-sm font-semibold text-white">Notifications</h2>
        </div>

        <div className="space-y-1">
          {[
            { key: 'newOrders' as const, label: 'New Orders', desc: 'Get notified when new orders are placed' },
            { key: 'reservations' as const, label: 'Reservation Alerts', desc: 'Alerts for new and upcoming reservations' },
            { key: 'lowStock' as const, label: 'Low Stock Warnings', desc: 'Notify when inventory is running low' },
            { key: 'weeklyReport' as const, label: 'Weekly Reports', desc: 'Receive weekly performance summaries' },
            { key: 'systemAlerts' as const, label: 'System Alerts', desc: 'Critical system notifications' },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between py-3 px-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div>
                <div className="text-sm text-white">{item.label}</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>{item.desc}</div>
              </div>
              <Toggle
                enabled={notifs[item.key]}
                onChange={(v) => setNotifs(prev => ({ ...prev, [item.key]: v }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Data Export Section */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-5">
          <Download size={16} style={{ color: '#DC2626' }} />
          <h2 className="text-sm font-semibold text-white">Data Export</h2>
        </div>

        <p className="text-xs mb-5" style={{ color: 'rgba(229,231,235,0.45)' }}>
          Export your analytics data in various formats. Exports include all outlets and the current date range.
        </p>

        <div className="grid grid-cols-1 gap-3">
          {[
            { label: 'Export Revenue Report (CSV)', icon: FileText, desc: 'Monthly revenue data for all outlets' },
            { label: 'Export Orders Report (CSV)', icon: FileText, desc: 'All order data with status breakdown' },
            { label: 'Export Full Analytics (PDF)', icon: Download, desc: 'Comprehensive PDF report with charts' },
          ].map((item, i) => {
            const Icon = item.icon
            return (
              <button
                key={i}
                className="flex items-center justify-between px-4 py-3 rounded-lg text-left transition-colors hover:bg-white/5"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg" style={{ background: 'rgba(220,38,38,0.1)' }}>
                    <Icon size={14} style={{ color: '#DC2626' }} />
                  </div>
                  <div>
                    <div className="text-sm text-white">{item.label}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(229,231,235,0.4)' }}>{item.desc}</div>
                  </div>
                </div>
                <ChevronRight size={14} style={{ color: 'rgba(229,231,235,0.3)' }} />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
