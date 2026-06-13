import type { Post, Event, ChatMessage } from '@/app/types'

export const FEATURED_POSTS: Post[] = [
  {
    id: 1,
    title: 'Festival Dominicano Hamilton 2026',
    slug: 'festival-dominicano-hamilton-2026',
    excerpt: 'El evento mas grande de la comunidad dominicana en Hamilton regresa este verano.',
    featured_image: null,
    category: 'featured',
    city: 'hamilton',
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    is_featured: true,
  },
  {
    id: 2,
    title: 'Nuevas visas de trabajo para dominicanos en Canada 2026',
    slug: 'visas-trabajo-dominicanos-canada-2026',
    excerpt: 'El gobierno canadiense abre nuevos programas migratorios con requisitos actualizados.',
    featured_image: null,
    category: 'featured',
    city: null,
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    is_featured: true,
  },
  {
    id: 3,
    title: 'Bachata en Toronto: el ritmo dominicano conquista Canada',
    slug: 'bachata-toronto-ritmo-dominicano',
    excerpt: 'Escuelas de bachata en Toronto registran record de inscripciones en 2026.',
    featured_image: null,
    category: 'featured',
    city: 'toronto',
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    is_featured: true,
  },
]

export const MOCK_EVENTS: Event[] = [
  {
    id: 1,
    name: 'Dia Nacional Dominicano',
    slug: 'dia-nacional-dominicano-2026',
    image: null,
    city: 'Nacional',
    venue: 'Varias ciudades',
    event_date: '2026-08-16',
    is_featured: true,
  },
  {
    id: 2,
    name: 'Festival Dominicano Hamilton 2026',
    slug: 'festival-dominicano-hamilton-2026',
    image: null,
    city: 'Hamilton',
    venue: 'Bayfront Park',
    event_date: '2026-06-21',
    is_featured: true,
  },
  {
    id: 3,
    name: 'Noche de merengue y bachata',
    slug: 'noche-merengue-bachata-toronto',
    image: null,
    city: 'Toronto',
    venue: 'Salsa Lounge',
    event_date: '2026-07-05',
    is_featured: false,
  },
]

export const MOCK_RECENT: Post[] = [
  {
    id: 4,
    title: 'Jugadores dominicanos brillan en la MLB esta semana',
    slug: 'dominicanos-mlb-semana',
    excerpt: '',
    featured_image: null,
    category: 'deportes',
    city: null,
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    is_featured: false,
  },
  {
    id: 5,
    title: 'Concierto de merengue llega a Toronto este julio',
    slug: 'concierto-merengue-toronto-julio',
    excerpt: '',
    featured_image: null,
    category: 'cultura',
    city: 'toronto',
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    is_featured: false,
  },
  {
    id: 6,
    title: 'Canada lanza nuevo programa de residencia permanente 2026',
    slug: 'canada-residencia-permanente-2026',
    excerpt: '',
    featured_image: null,
    category: 'inmigracion',
    city: null,
    published_at: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    is_featured: false,
  },
]

export const MOCK_CHAT: ChatMessage[] = [
  {
    id: 1,
    user_name: 'Maria R.',
    user_city: 'Hamilton',
    content: 'Alguien sabe donde consigo platanos verdes en Hamilton?',
    created_at: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    id: 2,
    user_name: 'Carlos M.',
    user_city: 'Toronto',
    content: 'En el mercado latino de Barton St! Siempre tienen.',
    created_at: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
  },
]

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `Hace ${mins} min`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `Hace ${hrs} hora${hrs > 1 ? 's' : ''}`
  return `Hace ${Math.floor(hrs / 24)} dia${Math.floor(hrs / 24) > 1 ? 's' : ''}`
}

export function formatEventDate(dateStr: string): { month: string; day: string } {
  const d = new Date(dateStr + 'T00:00:00')
  const month = d.toLocaleString('es', { month: 'short' }).replace('.', '')
  const day = String(d.getDate())
  return { month: month.charAt(0).toUpperCase() + month.slice(1), day }
}
