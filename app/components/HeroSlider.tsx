'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Post } from '@/app/types'
import { timeAgo } from '@/app/lib/mock-data'

const BG_COLORS = ['#2a2a2a', '#9eb5c8', '#b8afa6']

interface Props {
  posts: Post[]
}

export default function HeroSlider({ posts }: Props) {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % posts.length)
  }, [posts.length])

  useEffect(() => {
    const t = setInterval(next, 4000)
    return () => clearInterval(t)
  }, [next])

  if (!posts.length) return null

  const post = posts[current]

  const titleWords = post.title.toUpperCase().split(' ')
  const lines: string[] = []
  let line = ''
  titleWords.forEach(w => {
    if ((line + ' ' + w).trim().length > 11) {
      if (line) lines.push(line.trim())
      line = w
    } else {
      line = (line + ' ' + w).trim()
    }
  })
  if (line) lines.push(line.trim())
  const displayLines = lines.slice(0, 3)
  if (lines.length > 3) displayLines[2] = displayLines[2]

  return (
    <section style={{ position: 'relative', height: 295, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: BG_COLORS[current % BG_COLORS.length],
        transition: 'background 0.5s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.72) 100%)',
      }} />

      <div style={{
        position: 'absolute', top: 13, left: 14,
        display: 'flex', gap: 14,
      }}>
        {['Featured', post.city ? post.city.charAt(0).toUpperCase() + post.city.slice(1) : 'Canada'].map(label => (
          <span key={label} style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 10, letterSpacing: '0.1em',
            color: 'rgba(255,255,255,0.45)',
          }}>{label}</span>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 14px 14px' }}>
        {post.city && (
          <div style={{
            fontFamily: 'Barlow, sans-serif',
            fontSize: 10, color: 'rgba(255,255,255,0.55)',
            marginBottom: 5, display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {post.city.charAt(0).toUpperCase() + post.city.slice(1)}, ON
          </div>
        )}
        <div style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: 52, lineHeight: 0.92, color: '#fff', letterSpacing: '0.02em',
        }}>
          {displayLines.map((line, i) => (
            <div key={i} style={{ color: i === displayLines.length - 1 ? '#FD3C22' : '#fff' }}>
              {line}
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 8, display: 'flex', alignItems: 'center', gap: 6,
          fontFamily: 'Barlow, sans-serif', fontSize: 10,
          color: 'rgba(255,255,255,0.5)',
        }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          {timeAgo(post.published_at)}
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 14, right: 14,
        display: 'flex', gap: 5,
      }}>
        {posts.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === current ? 28 : 20,
              height: 3,
              borderRadius: 2,
              background: i === current ? '#FD3C22' : 'rgba(255,255,255,0.28)',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'width 0.3s ease, background 0.3s ease',
            }}
          />
        ))}
      </div>
    </section>
  )
}
