import styles from './FilterBar.module.css'

export default function FilterBar({
  brandOptions,
  modelOptions,
  selectedBrand,
  selectedModel,
  onBrandChange,
  onModelChange,
  onClear,
}) {
  const hasFilters = selectedBrand || selectedModel

  return (
    <div className={styles.filterBar}>
      <div className={styles.filters}>
        <label className={styles.label}>
          <span className={styles.labelText}>Brand</span>
          <select
            className={styles.select}
            value={selectedBrand || ''}
            onChange={(e) => onBrandChange(e.target.value || null)}
            aria-label="Filter by brand"
          >
            <option value="">All brands</option>
            {brandOptions.map((b) => (
              <option key={b.uid} value={b.uid}>
                {b.name}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.label}>
          <span className={styles.labelText}>Model</span>
          <select
            className={styles.select}
            value={selectedModel || ''}
            onChange={(e) => onModelChange(e.target.value || null)}
            aria-label="Filter by model"
          >
            <option value="">All models</option>
            {modelOptions.map((m) => (
              <option key={m.uid} value={m.name}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {hasFilters && (
        <button type="button" className={styles.clearBtn} onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  )
}
