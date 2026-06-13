'use client'

import type { Post } from '@/app/types'
import { timeAgo } from '@/app/lib/mock-data'

interface Props {
  localPost: Post | null
  recentPosts: Post[]
  cityName: string
}

export default function NewsFeed({ localPost, recentPosts, cityName }: Props) {
  return (
    <section style={{ background: '#f2ede6', padding: '10px 16px 0' }}>
      {localPost && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 22, color: '#1a1a1a', letterSpacing: '0.04em',
            }}>En {cityName} hoy</span>
            <button style={seeAllBtn}>Ver todo</button>
          </div>

          <div style={{
            background: '#fff',
            borderRadius: 10,
            overflow: 'hidden',
            marginBottom: 12,
            border: '0.5px solid rgba(0,0,0,0.06)',
          }}>
            <div style={{
              height: 90, background: '#ddd',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              <span style={{
                position: 'absolute', top: 7, left: 7,
                background: '#FD3C22', color: '#fff',
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 11, padding: '2px 8px', borderRadius: 3, letterSpacing: '0.05em',
              }}>Local</span>
            </div>
            <div style={{ padding: '8px 11px 10px' }}>
              <div style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 17, color: '#1a1a1a',
                lineHeight: 1.15, marginBottom: 5, letterSpacing: '0.02em',
              }}>{localPost.title}</div>
              <div style={metaStyle}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {timeAgo(localPost.published_at)} · 5 min
              </div>
            </div>
          </div>
        </>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: 22, color: '#1a1a1a', letterSpacing: '0.04em',
        }}>Recientes</span>
        <button style={seeAllBtn}>Ver todo</button>
      </div>

      <div>
        {recentPosts.map((post, i) => (
          <div key={post.id} style={{
            display: 'flex', gap: 9, alignItems: 'flex-start',
            padding: '7px 0',
            borderBottom: i < recentPosts.length - 1 ? '0.5px solid rgba(0,0,0,0.07)' : 'none',
            cursor: 'pointer',
          }}>
            <div style={{
              width: 50, height: 42, borderRadius: 7,
              background: '#ddd', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 14, color: '#1a1a1a',
                lineHeight: 1.15, marginBottom: 3, letterSpacing: '0.02em',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>{post.title}</div>
              <div style={metaStyle}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {timeAgo(post.published_at)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const seeAllBtn: React.CSSProperties = {
  fontFamily: 'Barlow, sans-serif',
  fontSize: 11, fontWeight: 500, color: '#FD3C22',
  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
}

const metaStyle: React.CSSProperties = {
  fontFamily: 'Barlow, sans-serif',
  fontSize: 9, color: '#aaa',
  display: 'flex', alignItems: 'center', gap: 4,
}
