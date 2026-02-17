import Card from '../Card/Card'
import styles from './MobileCard.module.css'

export default function MobileCard({ mobile }) {
  const { title, brand_name, model_name, description } = mobile

  return (
    <Card>
      <div className={styles.mobileCard}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.meta}>
          {brand_name} · {model_name}
        </p>
        <p className={styles.description}>{description}</p>
      </div>
    </Card>
  )
}
