import { useState, useRef } from 'react'
import styles from './SearchBar.module.css'

const TYPE_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'movie', label: 'Movies' },
  { value: 'series', label: 'Series' },
  { value: 'episode', label: 'Episodes' },
]

export default function SearchBar({ onSearch, loading, initialQuery = '' }) {
  const [input, setInput] = useState(initialQuery)
  const [type, setType] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) onSearch(input.trim(), type)
  }

  const handleClear = () => {
    setInput('')
    inputRef.current?.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} role="search">
      <div className={styles.inputRow}>
        <div className={styles.inputWrapper}>
          <span className={styles.searchIcon} aria-hidden>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>

          <input
            ref={inputRef}
            type="search"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Search movies, shows, episodes…"
            className={styles.input}
            aria-label="Search movies"
            autoComplete="off"
          />

          {input && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={handleClear}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <button
          type="submit"
          className={styles.searchBtn}
          disabled={loading || !input.trim()}
          aria-label="Search"
        >
          {loading ? (
            <span className={styles.spinner} />
          ) : (
            'Search'
          )}
        </button>
      </div>

      <div className={styles.filters} role="group" aria-label="Filter by type">
        {TYPE_OPTIONS.map(opt => (
          <button
            key={opt.value}
            type="button"
            className={`${styles.filterBtn} ${type === opt.value ? styles.filterActive : ''}`}
            onClick={() => {
              setType(opt.value)
              if (input.trim()) onSearch(input.trim(), opt.value)
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </form>
  )
}
