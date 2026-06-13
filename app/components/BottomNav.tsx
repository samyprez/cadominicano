'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

const TABS = [
  {
    href: '/', label: 'Inicio',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    href: '/noticias', label: 'Noticias',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2zm0 0H2v-2a2 2 0 0 1 2-2h0"/><line x1="11" y1="8" x2="17" y2="8"/><line x1="11" y1="12" x2="17" y2="12"/><line x1="11" y1="16" x2="17" y2="16"/><line x1="8" y1="8" x2="8.01" y2="8"/><line x1="8" y1="12" x2="8.01" y2="12"/><line x1="8" y1="16" x2="8.01" y2="16"/></svg>,
  },
]

const RIGHT_TABS = [
  {
    href: '/comunidad', label: 'Comunidad',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    href: '/cuenta', label: 'Cuenta',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  },
]

export default function BottomNav() {
  const pathname = usePathname()

  const tabStyle = (href: string): React.CSSProperties => ({
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    gap: 2, flex: 1, textDecoration: 'none',
    color: pathname === href ? '#FD3C22' : 'rgba(0,0,0,0.28)',
    paddingBottom: 2,
  })

  const labelStyle = (href: string): React.CSSProperties => ({
    fontFamily: '"Bebas Neue", sans-serif',
    fontSize: 10, letterSpacing: '0.05em',
    color: pathname === href ? '#FD3C22' : 'rgba(0,0,0,0.28)',
  })

  return (
    <nav style={{
      background: '#f2ede6',
      borderTop: '1px solid rgba(0,0,0,0.08)',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      padding: '8px 0 max(12px, env(safe-area-inset-bottom))',
      position: 'sticky', bottom: 0, zIndex: 50,
    }}>
      {TABS.map(tab => (
        <Link key={tab.href} href={tab.href} style={tabStyle(tab.href)}>
          {tab.icon}
          <span style={labelStyle(tab.href)}>{tab.label}</span>
        </Link>
      ))}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <button
          aria-label="Radio dominicana"
          style={{
            width: 46, height: 46,
            borderRadius: '50%',
            background: '#FD3C22',
            border: '3px solid #f2ede6',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            marginTop: -18,
            transition: 'transform 0.15s cubic-bezier(0.25,0.46,0.45,0.94)',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.94)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          onTouchStart={e => (e.currentTarget.style.transform = 'scale(0.94)')}
          onTouchEnd={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="0"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </button>
        <span style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: 10, letterSpacing: '0.05em', color: '#FD3C22',
        }}>Radio</span>
      </div>

      {RIGHT_TABS.map(tab => (
        <Link key={tab.href} href={tab.href} style={tabStyle(tab.href)}>
          {tab.icon}
          <span style={labelStyle(tab.href)}>{tab.label}</span>
        </Link>
      ))}
    </nav>
  )
}
