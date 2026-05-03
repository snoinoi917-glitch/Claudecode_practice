const CALIL_API_BASE = 'https://api.calil.jp'
const APP_KEY = process.env.CALIL_APP_KEY || ''

export interface Library {
  systemid: string
  systemname: string
  libkey: string
  libid: string
  short: string
  formal: string
  url_pc: string
  address: string
  pref: string
  city: string
  post: string
  tel: string
  geocode: string
  category: string
  emergeflg: string
  distance?: string
}

export interface BookAvailability {
  isbn: string
  title?: string
  libraries: {
    systemid: string
    systemname: string
    libkey: string
    status: 'OK' | 'Running' | 'Error'
    reserveurl?: string
  }[]
}

export async function searchLibraries(params: {
  pref?: string
  city?: string
  geocode?: string
  limit?: number
}): Promise<Library[]> {
  const query = new URLSearchParams({
    appkey: APP_KEY,
    format: 'json',
    callback: 'no',
  })
  if (params.pref) query.set('pref', params.pref)
  if (params.city) query.set('city', params.city)
  if (params.geocode) query.set('geocode', params.geocode)
  if (params.limit) query.set('limit', String(params.limit))

  const res = await fetch(`${CALIL_API_BASE}/library?${query}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Calil API error: ${res.status}`)
  return res.json()
}

export async function checkBook(isbn: string, systemid: string): Promise<unknown> {
  const query = new URLSearchParams({
    appkey: APP_KEY,
    isbn,
    systemid,
    format: 'json',
    callback: 'no',
  })

  const res = await fetch(`${CALIL_API_BASE}/check?${query}`)
  if (!res.ok) throw new Error(`Calil API error: ${res.status}`)
  return res.json()
}
