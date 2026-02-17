import { Link } from 'react-router-dom'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Mobile Showcase
      </Link>
      <nav className={styles.nav}>
        <Link to="/" className={styles.navLink}>
          Home
        </Link>
        <Link to="/mobiles" className={styles.navLink}>
          Mobiles
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  )
}
