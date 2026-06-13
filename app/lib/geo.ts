import type { GeoCity } from '@/app/types'

export const SUPPORTED_CITIES: GeoCity[] = [
  { name: 'Toronto',   slug: 'toronto',   province: 'ON' },
  { name: 'Hamilton',  slug: 'hamilton',  province: 'ON' },
  { name: 'Ottawa',    slug: 'ottawa',    province: 'ON' },
  { name: 'Montreal',  slug: 'montreal',  province: 'QC' },
  { name: 'Vancouver', slug: 'vancouver', province: 'BC' },
  { name: 'Calgary',   slug: 'calgary',   province: 'AB' },
]

export const DEFAULT_CITY: GeoCity = SUPPORTED_CITIES[0]

export async function detectCity(): Promise<GeoCity> {
  try {
    const saved = localStorage.getItem('cado_city')
    if (saved) {
      const parsed = JSON.parse(saved) as GeoCity
      const match = SUPPORTED_CITIES.find(c => c.slug === parsed.slug)
      if (match) return match
    }
  } catch {}

  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) })
    const data = await res.json()
    const cityName: string = data.city || ''
    const match = SUPPORTED_CITIES.find(
      c => c.name.toLowerCase() === cityName.toLowerCase()
    )
    const city = match || DEFAULT_CITY
    localStorage.setItem('cado_city', JSON.stringify(city))
    return city
  } catch {
    return DEFAULT_CITY
  }
}

export function saveCity(city: GeoCity) {
  localStorage.setItem('cado_city', JSON.stringify(city))
}
