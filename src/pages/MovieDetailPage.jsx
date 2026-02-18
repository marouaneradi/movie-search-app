import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getMovieById, getPosterUrl } from '../utils/omdb'
import ErrorMessage from '../components/ErrorMessage'
import styles from './MovieDetailPage.module.css'

const RATING_SOURCES = {
  'Internet Movie Database': 'IMDb',
  'Rotten Tomatoes': 'Rotten Tomatoes',
  Metacritic: 'Metacritic',
}

function Badge({ label }) {
  return <span className={styles.badge}>{label}</span>
}

function StatItem({ label, value }) {
  if (!value || value === 'N/A') return null
  return (
    <div className={styles.stat}>
      <dt className={styles.statLabel}>{label}</dt>
      <dd className={styles.statValue}>{value}</dd>
    </div>
  )
}

export default function MovieDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setMovie(null)

    getMovieById(id)
      .then(data => { if (!cancelled) setMovie(data) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [id])

  if (loading) return <DetailSkeleton />

  if (error) return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
        <ErrorMessage message={error} onRetry={() => window.location.reload()} />
      </div>
    </div>
  )

  if (!movie) return null

  const poster = getPosterUrl(movie.Poster)
  const genres = movie.Genre !== 'N/A' ? movie.Genre.split(', ') : []
  const ratings = movie.Ratings || []

  return (
    <div className={styles.page}>
      {/* Backdrop */}
      {poster && (
        <div className={styles.backdrop} aria-hidden>
          <img src={poster} alt="" />
          <div className={styles.backdropOverlay} />
        </div>
      )}

      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className={styles.layout}>
          {/* Poster */}
          <div className={styles.posterWrapper}>
            {poster ? (
              <img src={poster} alt={`${movie.Title} poster`} className={styles.poster} />
            ) : (
              <div className={styles.noPoster}>
                <span>◈</span>
                <p>No Poster</p>
              </div>
            )}
          </div>

          {/* Info */}
          <div className={styles.info}>
            <div className={styles.genres}>
              {genres.map(g => <Badge key={g} label={g} />)}
              {movie.Type !== 'N/A' && <Badge label={movie.Type} />}
            </div>

            <h1 className={styles.title}>{movie.Title}</h1>

            <div className={styles.meta}>
              {movie.Year !== 'N/A' && <span>{movie.Year}</span>}
              {movie.Runtime !== 'N/A' && <><span className={styles.dot}>·</span><span>{movie.Runtime}</span></>}
              {movie.Rated !== 'N/A' && <><span className={styles.dot}>·</span><span className={styles.rated}>{movie.Rated}</span></>}
            </div>

            {movie.Plot !== 'N/A' && (
              <p className={styles.plot}>{movie.Plot}</p>
            )}

            {/* Ratings */}
            {ratings.length > 0 && (
              <div className={styles.ratings}>
                {ratings.map(r => (
                  <div key={r.Source} className={styles.ratingCard}>
                    <div className={styles.ratingValue}>{r.Value}</div>
                    <div className={styles.ratingSource}>{RATING_SOURCES[r.Source] || r.Source}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Stats */}
            <dl className={styles.stats}>
              <StatItem label="Director" value={movie.Director} />
              <StatItem label="Writer" value={movie.Writer} />
              <StatItem label="Cast" value={movie.Actors} />
              <StatItem label="Language" value={movie.Language} />
              <StatItem label="Country" value={movie.Country} />
              <StatItem label="Released" value={movie.Released} />
              <StatItem label="Box Office" value={movie.BoxOffice} />
              <StatItem label="Awards" value={movie.Awards} />
            </dl>

            {/* IMDb link */}
            {movie.imdbID && (
              <a
                href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.imdbLink}
              >
                View on IMDb →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailSkeleton() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={`${styles.skBack} skeleton`} />
        <div className={styles.layout}>
          <div className={`${styles.skPoster} skeleton`} />
          <div className={styles.skInfo}>
            <div className={`skeleton`} style={{ height: 20, width: '40%', borderRadius: 6, marginBottom: 16 }} />
            <div className={`skeleton`} style={{ height: 48, width: '80%', borderRadius: 8, marginBottom: 12 }} />
            <div className={`skeleton`} style={{ height: 16, width: '30%', borderRadius: 6, marginBottom: 24 }} />
            <div className={`skeleton`} style={{ height: 80, width: '100%', borderRadius: 8, marginBottom: 24 }} />
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              {[1,2,3].map(i => (
                <div key={i} className={`skeleton`} style={{ height: 72, width: 100, borderRadius: 12 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
