import { Outlet, Link, useLocation } from 'react-router-dom'
import styles from './Layout.module.css'

export default function Layout() {
  const location = useLocation()

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>◈</span>
            <span className={styles.logoText}>CineFind</span>
          </Link>
          <nav className={styles.nav}>
            <a
              href="https://www.omdbapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navLink}
            >
              Powered by OMDb
            </a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerText}>
            CineFind — Built with React & OMDb API
          </p>
          <p className={styles.footerSub}>
            Movie data provided by{' '}
            <a href="https://www.omdbapi.com" target="_blank" rel="noopener noreferrer">
              OMDb
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
