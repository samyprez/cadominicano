export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  featured_image: string | null
  category: string
  city: string | null
  published_at: string
  is_featured: boolean
}

export interface Event {
  id: number
  name: string
  slug: string
  image: string | null
  city: string
  venue: string
  event_date: string
  is_featured: boolean
}

export interface ChatMessage {
  id: number
  user_name: string
  user_city: string | null
  content: string
  created_at: string
}

export interface GeoCity {
  name: string
  slug: string
  province: string
}
