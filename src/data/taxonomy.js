/**
 * Taxonomy-style filter options derived from dummy data.
 * In Contentstack, these would come from taxonomy terms (e.g. brands, models).
 * Use for filter dropdowns / chips on the Mobiles page.
 */
import { dummyBrands } from './dummyBrands'
import { dummyMobiles } from './dummyMobiles'

export function getBrandTaxonomy() {
  return dummyBrands.map((b) => ({ uid: b.uid, name: b.name }))
}

export function getModelTaxonomy(mobiles = dummyMobiles, brandUid = null) {
  const filtered = brandUid ? mobiles.filter((m) => m.brand_uid === brandUid) : mobiles
  const seen = new Set()
  return filtered
    .map((m) => ({ uid: m.uid, name: m.model_name, brand_uid: m.brand_uid }))
    .filter((m) => {
      const key = `${m.brand_uid}:${m.name}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
}

export function getMobilesFiltered({ brandUid, modelName }) {
  return dummyMobiles.filter((m) => {
    if (brandUid && m.brand_uid !== brandUid) return false
    if (modelName && m.model_name !== modelName) return false
    return true
  })
}
