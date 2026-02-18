const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com'

if (!API_KEY || API_KEY === 'your_api_key_here') {
  console.warn(
    '⚠️  OMDb API key not set. Add VITE_OMDB_API_KEY to your .env file.\n' +
    '   Get a free key at: https://www.omdbapi.com/apikey.aspx'
  )
}

export async function searchMovies(query, page = 1, type = '') {
  if (!query.trim()) return { Search: [], totalResults: '0' }

  const params = new URLSearchParams({
    apikey: API_KEY,
    s: query,
    page,
    ...(type && { type }),
  })

  const res = await fetch(`${BASE_URL}?${params}`)
  if (!res.ok) throw new Error(`Network error: ${res.status}`)

  const data = await res.json()
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') return { Search: [], totalResults: '0' }
    throw new Error(data.Error || 'Unknown error')
  }

  return data
}

export async function getMovieById(id) {
  const params = new URLSearchParams({
    apikey: API_KEY,
    i: id,
    plot: 'full',
  })

  const res = await fetch(`${BASE_URL}?${params}`)
  if (!res.ok) throw new Error(`Network error: ${res.status}`)

  const data = await res.json()
  if (data.Response === 'False') throw new Error(data.Error || 'Movie not found')

  return data
}

export function getPosterUrl(poster) {
  return poster && poster !== 'N/A' ? poster : null
}
