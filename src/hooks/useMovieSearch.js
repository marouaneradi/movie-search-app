import { useState, useCallback, useRef } from 'react'
import { searchMovies } from '../utils/omdb'

const RESULTS_PER_PAGE = 10

export function useMovieSearch() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [movies, setMovies] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

  const abortRef = useRef(null)

  const search = useCallback(async (searchQuery, page = 1, searchType = type) => {
    if (!searchQuery.trim()) return

    // Cancel any in-flight request
    if (abortRef.current) abortRef.current = false

    const currentSearch = {}
    abortRef.current = currentSearch

    setLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const data = await searchMovies(searchQuery, page, searchType)
      if (abortRef.current !== currentSearch) return // stale

      setMovies(data.Search || [])
      setTotalResults(parseInt(data.totalResults, 10) || 0)
      setCurrentPage(page)
    } catch (err) {
      if (abortRef.current !== currentSearch) return
      setError(err.message)
      setMovies([])
      setTotalResults(0)
    } finally {
      if (abortRef.current === currentSearch) setLoading(false)
    }
  }, [type])

  const handleSearch = useCallback((q, t = type) => {
    setQuery(q)
    setType(t)
    search(q, 1, t)
  }, [search, type])

  const goToPage = useCallback((page) => {
    search(query, page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [search, query])

  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE)

  return {
    query,
    type,
    setType,
    movies,
    totalResults,
    currentPage,
    totalPages,
    loading,
    error,
    hasSearched,
    handleSearch,
    goToPage,
  }
}
