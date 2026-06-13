'use client'

import { useState, useEffect } from 'react'
import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import EventsSlider from './components/EventsSlider'
import NewsFeed from './components/NewsFeed'
import CommunityChat from './components/CommunityChat'
import BottomNav from './components/BottomNav'
import { detectCity } from './lib/geo'
import { FEATURED_POSTS, MOCK_EVENTS, MOCK_RECENT, MOCK_CHAT } from './lib/mock-data'
import type { GeoCity } from './types'

export default function HomePage() {
  const [city, setCity] = useState<GeoCity>({ name: 'Toronto', slug: 'toronto', province: 'ON' })

  useEffect(() => {
    detectCity().then(setCity)
  }, [])

  const localPost = MOCK_RECENT.find(p => p.city === city.slug) || MOCK_RECENT[0]

  return (
    <div style={{ minHeight: '100dvh', background: '#f2ede6', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, paddingBottom: 8 }}>
        <HeroSlider posts={FEATURED_POSTS} />
        <EventsSlider events={MOCK_EVENTS} />
        <NewsFeed
          localPost={localPost}
          recentPosts={MOCK_RECENT}
          cityName={city.name}
        />
        <CommunityChat messages={MOCK_CHAT} />
      </main>

      <BottomNav />
    </div>
  )
}
