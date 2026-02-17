import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/mobiles">Mobiles</Link>
        </nav>
        <p className={styles.copyright}>
          © {currentYear} Mobile Showcase. Content powered by Contentstack.
        </p>
      </div>
    </footer>
  )
}
