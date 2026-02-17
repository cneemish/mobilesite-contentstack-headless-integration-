import { useMemo, useState } from 'react'
import {
  getBrandTaxonomy,
  getModelTaxonomy,
  getMobilesFiltered,
} from '../../data/taxonomy'
import FilterBar from '../../components/FilterBar/FilterBar'
import MobileCard from '../../components/MobileCard/MobileCard'
import styles from './Mobiles.module.css'

export default function Mobiles() {
  const [selectedBrand, setSelectedBrand] = useState(null)
  const [selectedModel, setSelectedModel] = useState(null)

  const brandOptions = useMemo(() => getBrandTaxonomy(), [])
  const modelOptions = useMemo(
    () => getModelTaxonomy(undefined, selectedBrand),
    [selectedBrand]
  )
  const mobiles = useMemo(
    () =>
      getMobilesFiltered({
        brandUid: selectedBrand || undefined,
        modelName: selectedModel || undefined,
      }),
    [selectedBrand, selectedModel]
  )

  const handleBrandChange = (brandUid) => {
    setSelectedBrand(brandUid || null)
    setSelectedModel(null)
  }

  const handleModelChange = (modelName) => {
    setSelectedModel(modelName || null)
  }

  const handleClear = () => {
    setSelectedBrand(null)
    setSelectedModel(null)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Mobiles</h1>
        <p className={styles.subtitle}>
          Browse by brand and model. Filters use taxonomy-style data (Contentstack-ready).
        </p>
      </header>

      <FilterBar
        brandOptions={brandOptions}
        modelOptions={modelOptions}
        selectedBrand={selectedBrand}
        selectedModel={selectedModel}
        onBrandChange={handleBrandChange}
        onModelChange={handleModelChange}
        onClear={handleClear}
      />

      <div className={styles.results}>
        {mobiles.length === 0 ? (
          <p className={styles.empty}>No mobiles match the selected filters.</p>
        ) : (
          <ul className={styles.grid}>
            {mobiles.map((mobile) => (
              <li key={mobile.uid}>
                <MobileCard mobile={mobile} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
