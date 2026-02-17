import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { dummyBrands } from '../../data/dummyBrands'
import styles from './Home.module.css'

export default function Home() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden />
        <h1 className={`${styles.heroTitle} ${styles.cascade}`}>
          Mobile Showcase
        </h1>
        <p className={`${styles.heroSubtitle} ${styles.cascade}`} style={{ animationDelay: '0.1s' }}>
          Explore brands and their milestone devices.
        </p>
        <p className={`${styles.heroMuted} ${styles.cascade}`} style={{ animationDelay: '0.2s' }}>
          Data powered by Contentstack
        </p>
      </section>

      <section ref={sectionRef} className={styles.section}>
        <h2 className={`${styles.sectionTitle} ${visible ? styles.cascadeIn : ''}`}>
          Brands
        </h2>
        <p className={`${styles.sectionIntro} ${visible ? styles.cascadeIn : ''}`} style={{ animationDelay: '0.05s' }}>
          Key dates and first products from each brand.
        </p>
        <ul className={styles.brandGrid}>
          {dummyBrands.map((brand, i) => (
            <li
              key={brand.uid}
              className={visible ? styles.cascadeIn : ''}
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              <Link to="/mobiles" className={styles.brandCard}>
                <div className={styles.cardImageWrap}>
                  <img
                    src={brand.imageUrl}
                    alt=""
                    className={styles.cardImage}
                    loading="lazy"
                  />
                  <span className={styles.cardBadge}>{brand.name}</span>
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.brandName}>{brand.name}</h3>
                  <p className={styles.brandDescription}>{brand.description}</p>
                  <dl className={styles.brandMeta}>
                    <dt>First product</dt>
                    <dd>{brand.firstProductName}</dd>
                    <dt>Date</dt>
                    <dd>{brand.firstProductDate}</dd>
                  </dl>
                  <span className={styles.viewMobiles}>
                    View mobiles <span className={styles.arrow}>→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
