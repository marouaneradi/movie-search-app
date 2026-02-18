import SearchBar from '../components/SearchBar'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import SkeletonGrid from '../components/SkeletonGrid'
import ErrorMessage from '../components/ErrorMessage'
import { useMovieSearch } from '../hooks/useMovieSearch'
import styles from './SearchPage.module.css'

export default function SearchPage() {
  const {
    query,
    movies,
    totalResults,
    currentPage,
    totalPages,
    loading,
    error,
    hasSearched,
    handleSearch,
    goToPage,
  } = useMovieSearch()

  const isEmpty = hasSearched && !loading && !error && movies.length === 0

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Discover<br />Cinema
          </h1>
          <p className={styles.heroSub}>
            Search millions of movies, series, and episodes
          </p>
          <SearchBar onSearch={handleSearch} loading={loading} initialQuery={query} />
        </div>
      </section>

      {/* Results */}
      <section className={styles.results}>
        <div className={styles.container}>
          {hasSearched && !loading && !error && movies.length > 0 && (
            <div className={styles.resultsHeader}>
              <p className={styles.resultsCount}>
                <span className={styles.count}>{totalResults.toLocaleString()}</span>
                {' '}results for{' '}
                <span className={styles.queryText}>"{query}"</span>
              </p>
              <p className={styles.pageInfo}>Page {currentPage} of {totalPages}</p>
            </div>
          )}

          {loading && <SkeletonGrid count={10} />}

          {error && <ErrorMessage message={error} />}

          {isEmpty && (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>◈</span>
              <h3 className={styles.emptyTitle}>No results found</h3>
              <p className={styles.emptyText}>
                Try a different title or check your spelling
              </p>
            </div>
          )}

          {!loading && !error && movies.length > 0 && (
            <>
              <div className={styles.grid}>
                {movies.map(movie => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            </>
          )}

          {!hasSearched && (
            <div className={styles.prompt}>
              <div className={styles.promptGrid}>
                {['The Godfather', 'Blade Runner', 'Spirited Away', 'Inception', 'Parasite', 'Interstellar'].map(t => (
                  <button
                    key={t}
                    className={styles.promptTag}
                    onClick={() => handleSearch(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <p className={styles.promptLabel}>Popular searches</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
