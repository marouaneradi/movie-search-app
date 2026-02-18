import { Link } from 'react-router-dom'
import { getPosterUrl } from '../utils/omdb'
import styles from './MovieCard.module.css'

const TYPE_LABELS = {
  movie: 'Film',
  series: 'Series',
  episode: 'Episode',
  game: 'Game',
}

export default function MovieCard({ movie }) {
  const poster = getPosterUrl(movie.Poster)
  const typeLabel = TYPE_LABELS[movie.Type] || movie.Type

  return (
    <Link to={`/movie/${movie.imdbID}`} className={styles.card}>
      <div className={styles.poster}>
        {poster ? (
          <img src={poster} alt={`${movie.Title} poster`} loading="lazy" />
        ) : (
          <div className={styles.noPoster}>
            <span className={styles.noPosterIcon}>◈</span>
            <span className={styles.noPosterText}>No Poster</span>
          </div>
        )}
        <div className={styles.overlay}>
          <span className={styles.viewBtn}>View Details →</span>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.meta}>
          {typeLabel && <span className={styles.type}>{typeLabel}</span>}
          <span className={styles.year}>{movie.Year}</span>
        </div>
        <h3 className={styles.title}>{movie.Title}</h3>
      </div>
    </Link>
  )
}
