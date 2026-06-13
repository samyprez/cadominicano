'use client'

import type { Event } from '@/app/types'
import { formatEventDate } from '@/app/lib/mock-data'

const CARD_COLORS = ['#2a2a2a', '#c0391e', '#1A6EBF', '#2a2a2a']

interface Props {
  events: Event[]
}

export default function EventsSlider({ events }: Props) {
  return (
    <section style={{ background: '#f2ede6', padding: '12px 0 0' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', marginBottom: 10,
      }}>
        <span style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: 22, color: '#1a1a1a', letterSpacing: '0.04em',
        }}>
          Proximos Eventos
        </span>
        <button style={{
          fontFamily: 'Barlow, sans-serif',
          fontSize: 11, fontWeight: 500, color: '#FD3C22',
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
        }}>
          Ver todo
        </button>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        overflowX: 'auto',
        padding: '0 16px 16px',
        scrollbarWidth: 'none',
        gap: 0,
      }}
        className="events-rail"
      >
        {events.map((ev, idx) => {
          const isMain = idx === 1
          const { month, day } = formatEventDate(ev.event_date)
          return (
            <div
              key={ev.id}
              style={{
                flexShrink: 0,
                width: isMain ? 165 : 110,
                opacity: isMain ? 1 : 0.62,
                borderRadius: 12,
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                marginLeft: idx === 0 ? 0 : 5,
                marginRight: idx === events.length - 1 ? 0 : 0,
                transition: 'opacity 0.2s ease',
              }}
            >
              <div style={{
                width: '100%',
                height: isMain ? 205 : 154,
                background: CARD_COLORS[idx % CARD_COLORS.length],
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>

                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.82) 100%)',
                }} />

                <span style={{
                  position: 'absolute', top: 7, left: 7,
                  background: '#FD3C22', color: '#fff',
                  fontFamily: '"Bebas Neue", sans-serif',
                  fontSize: 10, padding: '2px 8px', borderRadius: 20,
                  letterSpacing: '0.04em',
                }}>
                  {ev.city}
                </span>

                <span style={{
                  position: 'absolute', top: 7, right: 7,
                  background: 'rgba(255,255,255,0.15)',
                  border: '0.5px solid rgba(255,255,255,0.3)',
                  color: '#fff',
                  fontFamily: '"Bebas Neue", sans-serif',
                  fontSize: 12, padding: '2px 7px', borderRadius: 5,
                  textAlign: 'center', lineHeight: 1.4,
                }}>
                  {month}<br />{day}
                </span>

                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '7px 9px' }}>
                  <div style={{
                    fontFamily: '"Bebas Neue", sans-serif',
                    fontSize: isMain ? 14 : 12,
                    color: '#fff', lineHeight: 1.15,
                    marginBottom: 2, letterSpacing: '0.02em',
                  }}>
                    {ev.name}
                  </div>
                  <div style={{
                    fontFamily: 'Barlow, sans-serif',
                    fontSize: 9, color: 'rgba(255,255,255,0.6)',
                    display: 'flex', alignItems: 'center', gap: 2,
                  }}>
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {ev.venue}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <style>{`.events-rail::-webkit-scrollbar{display:none}`}</style>
    </section>
  )
}
