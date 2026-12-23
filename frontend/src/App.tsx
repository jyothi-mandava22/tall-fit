
import { useEffect, useMemo, useState } from 'react'
import './index.css'

type Page = 'home' | 'catalogue' | 'find' | 'detail' | 'guide'

type Measurement = {
  valueCm: number | null
  originalLabel: string | null
  sourceType: string
}

type Size = {
  id: string
  productId: string
  sizeLabel: string
  measurements: {
    inseam: Measurement | null
    waist: Measurement | null
    rise: Measurement | null
  }
}

type Product = {
  id: string
  name: string
  style: string
  lengthLabel: string
  brand: string
  brandId: string
  productUrl?: string
  imageUrl?: string
  totalLengthCm: number | null
  availableSizes: string[]
  sizes: Size[]
}

type Brand = {
  id: string
  name: string
}

type Range = {
  min: number
  max: number
}

type Recommendation = {
  product: Product
  size: Size
  verdict: string
  reason: string
  dimensions: any[]
}

const API = '/api'

const STYLES = [
  'Bootcut',
  'Cargo',
  'Flared',
  'Skinny',
  'Straight',
  'Wide Leg',
]

function getArray(payload: any): any[] {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.products)) return payload.products
  if (Array.isArray(payload?.brands)) return payload.brands
  if (Array.isArray(payload?.sizes)) return payload.sizes
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.value)) return payload.value
  return []
}

function normaliseStyle(value: unknown): string {
  if (!value) return 'Style not listed'

  const text = String(value)
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .trim()
    .toLowerCase()

  return text
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function normaliseProduct(item: any): Product {
  const brand =
    item.brand_name ??
    item.brandName ??
    (typeof item.brand === 'string'
      ? item.brand
      : item.brand?.name) ??
    'Brand not listed'

  return {
    id: String(item.id),
    name: item.name ?? item.productName ?? 'Unnamed jeans',
    style: normaliseStyle(item.style),
    lengthLabel:
      item.lengthLabel ??
      item.length_label ??
      item.total_length_original_label ??
      item.lengthType ??
      item.length_type ??
      'Not specified',
    brand: String(brand),
    brandId: String(
      item.brand_id ??
      item.brandId ??
      item.brand?.id ??
      '',
    ),
    productUrl:
      item.product_url ??
      item.productUrl ??
      undefined,
    imageUrl:
      item.image_url ??
      item.imageUrl ??
      item.image ??
      undefined,
    totalLengthCm:
      item.total_length_cm != null
        ? Number(item.total_length_cm)
        : item.totalLengthCm != null
          ? Number(item.totalLengthCm)
          : null,
    availableSizes: [],
    sizes: [],
  }
}

function normaliseMeasurement(value: any): Measurement | null {
  if (value == null) return null

  if (typeof value === 'number') {
    return {
      valueCm: Number.isFinite(value) ? value : null,
      originalLabel: null,
      sourceType: 'UNKNOWN',
    }
  }

  if (typeof value !== 'object') return null

  const valueCm =
    value.value_cm ??
    value.valueCm ??
    value.inseam_cm ??
    value.waist_cm ??
    value.rise_cm ??
    null

  return {
    valueCm: valueCm === null ? null : Number(valueCm),
    originalLabel: value.original_label ?? value.originalLabel ?? null,
    sourceType: value.source_type ?? value.sourceType ?? 'UNKNOWN',
  }
}

function normaliseSize(item: any): Size {
  const measurements =
    item.measurements ??
    item.measurementSet ??
    item.measurement_set ??
    {}

  return {
    id: String(item.id),
    productId: String(
      item.product_id ??
      item.productId ??
      '',
    ),
    sizeLabel: String(
      item.size_label ??
      item.sizeLabel ??
      'Unknown size',
    ),
    measurements: {
      inseam: normaliseMeasurement(
        measurements.inseam ?? item.inseam_cm ?? item.inseam,
      ),
      waist: normaliseMeasurement(
        measurements.waist ?? item.waist_cm ?? item.waist,
      ),
      rise: normaliseMeasurement(
        measurements.rise ?? item.rise_cm ?? item.rise,
      ),
    },
  }
}

function cmToInches(value: number): number {
  return value / 2.54
}

function formatMeasurement(value: number | null): string {
  if (value === null || !Number.isFinite(value)) {
    return 'Not available'
  }

  return `${value.toFixed(2)} cm / ${cmToInches(value).toFixed(2)} in`
}

function App() {
  const [page, setPage] = useState<Page>('home')

  const [products, setProducts] = useState<Product[]>([])
  const [brands, setBrands] = useState<Brand[]>([])

  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null)

  const [sizes, setSizes] = useState<Size[]>([])
  const [selectedSizeId, setSelectedSizeId] = useState('')

  const [detailLoading, setDetailLoading] = useState(false)

  const [styleFilter, setStyleFilter] = useState('')
  const [brandFilter, setBrandFilter] = useState('')
  const [sizeFilter, setSizeFilter] = useState('')
  const [search, setSearch] = useState('')

  const [unit, setUnit] = useState<'cm' | 'in'>('cm')

  const [inseamMin, setInseamMin] = useState('')
  const [inseamMax, setInseamMax] = useState('')

  const [totalLengthMin, setTotalLengthMin] = useState('')
  const [totalLengthMax, setTotalLengthMax] = useState('')

  const [waistMin, setWaistMin] = useState('')
  const [waistMax, setWaistMax] = useState('')

  const [riseMin, setRiseMin] = useState('')
  const [riseMax, setRiseMax] = useState('')

  const [formError, setFormError] = useState('')

  const [recommendations, setRecommendations] =
    useState<Recommendation[]>([])

  const [recommendationLoading, setRecommendationLoading] =
    useState(false)

  const [recommendationError, setRecommendationError] =
    useState('')

  const [compareResult, setCompareResult] = useState<any>(null)
  const [compareLoading, setCompareLoading] = useState(false)
  const [compareError, setCompareError] = useState('')

  function navigate(nextPage: Page) {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    async function loadCatalogue() {
      setLoading(true)
      setLoadError('')

      try {
        const [productResponse, brandResponse] =
          await Promise.all([
            fetch(`${API}/products?page=1&page_size=100`),
            fetch(`${API}/brands`),
          ])

        if (!productResponse.ok) {
          throw new Error('Could not load the jeans catalogue.')
        }

        if (!brandResponse.ok) {
          throw new Error('Could not load the brand list.')
        }

        const productPayload = await productResponse.json()
        const brandPayload = await brandResponse.json()

        const loadedProducts =
          getArray(productPayload).map(normaliseProduct)

        const loadedBrands: Brand[] =
          getArray(brandPayload).map((item: any) => ({
            id: String(item.id),
            name: String(item.name ?? item.brand_name ?? 'Brand not listed'),
          }))

        const productsWithSizes = await Promise.all(
          loadedProducts.map(async (product) => {
            try {
              const response = await fetch(
                `${API}/products/${product.id}/sizes`,
              )

              if (!response.ok) return product

              const payload = await response.json()
              const loadedSizes =
                getArray(payload).map(normaliseSize)

              return {
                ...product,
                sizes: loadedSizes,
                availableSizes: loadedSizes.map(
                  (size) => size.sizeLabel,
                ),
              }
            } catch {
              return product
            }
          }),
        )

        setProducts(productsWithSizes)
        setBrands(loadedBrands)
      } catch (error) {
        setLoadError(
          error instanceof Error
            ? error.message
            : 'Something went wrong loading the catalogue.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadCatalogue()
  }, [])

  const sortedProducts = useMemo(() => {
    return [...products].sort(
      (a, b) =>
        a.brand.localeCompare(b.brand) ||
        a.name.localeCompare(b.name),
    )
  }, [products])

  const sortedBrands = useMemo(() => {
    return [...brands].sort(
      (a, b) => a.name.localeCompare(b.name),
    )
  }, [brands])

  const availableStyles = useMemo(() => {
    const actualStyles = products
      .map((product) => product.style)
      .filter((style) => style !== 'Style not listed')

    return [...new Set([...STYLES, ...actualStyles])]
      .sort((a, b) => a.localeCompare(b))
  }, [products])

  const availableSizes = useMemo(() => {
    const allSizes = products.flatMap(
      (product) => product.availableSizes,
    )

    return [...new Set(allSizes)].sort((a, b) => {
      const numberA = Number(a)
      const numberB = Number(b)

      if (Number.isFinite(numberA) && Number.isFinite(numberB)) {
        return numberA - numberB
      }

      return a.localeCompare(b)
    })
  }, [products])

  const filteredProducts = useMemo(() => {
    return sortedProducts.filter((product) => {
      const matchesSearch =
        !search ||
        `${product.name} ${product.brand} ${product.style}`
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesStyle =
        !styleFilter || product.style === styleFilter

      const matchesBrand =
        !brandFilter || product.brandId === brandFilter

      const matchesSize =
        !sizeFilter ||
        product.availableSizes.includes(sizeFilter)

      return (
        matchesSearch &&
        matchesStyle &&
        matchesBrand &&
        matchesSize
      )
    })
  }, [
    sortedProducts,
    search,
    styleFilter,
    brandFilter,
    sizeFilter,
  ])

  async function openProduct(product: Product) {
    setSelectedProduct(product)
    setSizes(product.sizes)
    setSelectedSizeId(product.sizes[0]?.id ?? '')
    setCompareResult(null)
    setCompareError('')
    setDetailLoading(true)

    navigate('detail')

    try {
      const response = await fetch(
        `${API}/products/${product.id}/sizes`,
      )

      if (!response.ok) {
        throw new Error('Could not load product measurements.')
      }

      const payload = await response.json()
      const loadedSizes = getArray(payload).map(normaliseSize)

      setSizes(loadedSizes)

      if (loadedSizes.length > 0) {
        setSelectedSizeId(loadedSizes[0].id)
      }
    } catch (error) {
      setCompareError(
        error instanceof Error
          ? error.message
          : 'Could not load sizes.',
      )
    } finally {
      setDetailLoading(false)
    }
  }

  function toCm(value: string): number | null {
    if (value.trim() === '') return null

    const number = Number(value)

    if (!Number.isFinite(number)) return null

    return unit === 'in' ? number * 2.54 : number
  }

  function validateRange(
    label: string,
    minimum: string,
    maximum: string,
    required: boolean,
  ): Range | null {
    if (!minimum.trim() && !maximum.trim()) {
      if (required) {
        throw new Error(`${label} is required.`)
      }

      return null
    }

    if (!minimum.trim() || !maximum.trim()) {
      throw new Error(
        `Enter both minimum and maximum ${label} values.`,
      )
    }

    const min = toCm(minimum)
    const max = toCm(maximum)

    if (
      min === null ||
      max === null ||
      min <= 0 ||
      max <= 0 ||
      min > max
    ) {
      throw new Error(`Enter a valid ${label} range.`)
    }

    if (required && min === max) {
      throw new Error(
        `${label} minimum and maximum must be different.`,
      )
    }

    return { min, max }
  }

  function getPreferences() {
    const totalLength = validateRange(
      'total garment length',
      totalLengthMin,
      totalLengthMax,
      true,
    )

    const inseam = validateRange(
      'inseam',
      inseamMin,
      inseamMax,
      true,
    )

    const waist = validateRange(
      'waist',
      waistMin,
      waistMax,
      false,
    )

    const rise = validateRange(
      'rise',
      riseMin,
      riseMax,
      false,
    )

    if (!inseam || !totalLength) {
      throw new Error(
        'Total garment length and inseam are required.',
      )
    }

    return {
      inseam: {
        min_cm: inseam.min,
        max_cm: inseam.max,
        default_applied: false,
      },
      totalLength: {
        min_cm: totalLength.min,
        max_cm: totalLength.max,
        default_applied: false,
      },
      waist: waist
        ? {
            min_cm: waist.min,
            max_cm: waist.max,
            default_applied: false,
          }
        : null,
      rise: rise
        ? {
            min_cm: rise.min,
            max_cm: rise.max,
            default_applied: false,
          }
        : null,
    }
  }

  async function submitMeasurementForm() {
    setFormError('')
    setRecommendationError('')
    setRecommendations([])

    let preferences: ReturnType<typeof getPreferences>

    try {
      preferences = getPreferences()
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : 'Check your measurements.',
      )
      return
    }

    if (products.length === 0) {
      setFormError('No catalogue products are currently available.')
      return
    }

    setRecommendationLoading(true)

    try {
      const candidates = products.flatMap((product) =>
        product.sizes.map((size) => ({
          product,
          size,
        })),
      )

      if (candidates.length === 0) {
        throw new Error(
          'No product sizes are available for comparison.',
        )
      }

      const results: Recommendation[] = []
      const batchSize = 8

      for (
        let index = 0;
        index < candidates.length;
        index += batchSize
      ) {
        const batch = candidates.slice(
          index,
          index + batchSize,
        )

        const batchResults = await Promise.all(
          batch.map(async ({ product, size }) => {
            try {
              const response = await fetch(
                `${API}/fit/compare`,
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    product_size_id: size.id,
                    preferences,
                  }),
                },
              )

              if (!response.ok) return null

              const payload = await response.json()
              const comparison =
                payload.data?.comparison ??
                payload.comparison

              if (!comparison) return null

              return {
                product,
                size,
                verdict: comparison.verdict ?? 'No verdict',
                reason:
                  comparison.verdict_reason ??
                  comparison.verdictReason ??
                  '',
                dimensions:
                  comparison.dimensions ?? [],
              } as Recommendation
            } catch {
              return null
            }
          }),
        )

        results.push(
          ...batchResults.filter(
            (item): item is Recommendation => item !== null,
          ),
        )
      }

      const matches = results.filter((item) =>
  ['likely fit', 'likely long'].includes(
    item.verdict.toLowerCase(),
  ),
)

      matches.sort((a, b) => {
  const priority = (verdict: string) =>
    verdict.toLowerCase() === 'likely fit' ? 0 : 1

  return (
    priority(a.verdict) - priority(b.verdict) ||
    a.product.brand.localeCompare(b.product.brand) ||
    a.product.name.localeCompare(b.product.name) ||
    a.size.sizeLabel.localeCompare(b.size.sizeLabel)
  )
})

      setRecommendations(matches)

      if (matches.length === 0) {
        setRecommendationError(
          'No likely-fit matches were found. Try widening your measurement ranges. Products with missing measurement data may not be comparable.',
        )
      }
    } catch (error) {
      setRecommendationError(
        error instanceof Error
          ? error.message
          : 'Could not calculate recommendations.',
      )
    } finally {
      setRecommendationLoading(false)
    }
  }

  async function compareSelectedSize() {
    if (!selectedSizeId) {
      setCompareError('Select a size before comparing.')
      return
    }

    setCompareLoading(true)
    setCompareError('')
    setCompareResult(null)

    try {
      const preferences = getPreferences()

      const response = await fetch(`${API}/fit/compare`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_size_id: selectedSizeId,
          preferences,
        }),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(
          payload.error?.message ??
          payload.message ??
          'Comparison could not be completed.',
        )
      }

      setCompareResult(
        payload.data?.comparison ??
        payload.comparison ??
        payload,
      )
    } catch (error) {
      setCompareError(
        error instanceof Error
          ? error.message
          : 'Comparison failed.',
      )
    } finally {
      setCompareLoading(false)
    }
  }

  function resetFilters() {
    setStyleFilter('')
    setBrandFilter('')
    setSizeFilter('')
    setSearch('')
  }

  function ProductCard({ product }: { product: Product }) {
    return (
      <article className="product">
        <div className="visual">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <div className="denim-placeholder">
              <div className="denim-legs">
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="prodtext">
          <div className="meta">
            {product.brand} · {product.style}
          </div>

          <h3>{product.name}</h3>

          <p>
            {product.lengthLabel}
            {product.lengthLabel !== 'Not specified'
              ? ' total length'
              : ''}
          </p>

          <div className="prodfoot">
            <button onClick={() => openProduct(product)}>
              View details →
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="app">
      <header className="top">
        <button className="logo" onClick={() => navigate('home')}>
          TallFit
        </button>

        <nav className="nav" aria-label="Main navigation">
          <button
            className={page === 'home' ? 'active' : ''}
            onClick={() => navigate('home')}
          >
            Home
          </button>

          <button
            className={page === 'catalogue' ? 'active' : ''}
            onClick={() => navigate('catalogue')}
          >
            Shop jeans
          </button>

          <button
            className={page === 'guide' ? 'active' : ''}
            onClick={() => navigate('guide')}
          >
            How it works
          </button>

          <button className="cta" onClick={() => navigate('find')}>
            Find my jeans →
          </button>
        </nav>
      </header>

      <main>
        {page === 'home' && (
          <section className="view active">
            <div className="hero">
              <div>
                <div className="eyebrow">
                  A better way to find your length
                </div>

                <h1>
                  Jeans that make sense{' '}
                  <span>by the measurements.</span>
                </h1>

                <p className="lead">
                  Stop guessing from size labels. Compare actual
                  garment measurements with the measurements you prefer.
                </p>

                <div className="actions">
                  <button
                    className="btn"
                    onClick={() => navigate('catalogue')}
                  >
                    Shop all jeans →
                  </button>

                  <button
                    className="btn alt"
                    onClick={() => navigate('find')}
                  >
                    Find my jeans
                  </button>
                </div>
              </div>

              <div className="hero-art">
                <img
                  src="/images/hero.webp"
                  alt="Women wearing jeans"
                />
              </div>
            </div>

            <div className="principles">
              <article className="tile">
                <small>01</small>
                <h3>Start with a pair you like</h3>
                <p>
                  Use a well-fitting pair of jeans as your reference.
                  Measure the garment, not your body.
                </p>
              </article>

              <article className="tile">
                <small>02</small>
                <h3>Look beyond the size label</h3>
                <p>
                  Compare inseam, waist and rise where product
                  measurements are available.
                </p>
              </article>

              <article className="tile">
                <small>03</small>
                <h3>See the measurement match</h3>
                <p>
                  Understand which available sizes fall within
                  your stated measurement preferences.
                </p>
              </article>
            </div>

            <div className="panel home-guide">
              <div>
                <div className="eyebrow">Need a little help?</div>
                <h3>Learn how to measure your jeans.</h3>
                <p>
                  A short guide to measuring a reference garment
                  consistently.
                </p>
              </div>

              <button
                className="btn alt"
                onClick={() => navigate('guide')}
              >
                Open guide →
              </button>
            </div>
          </section>
        )}

        {page === 'catalogue' && (
          <section className="view active">
            <div className="head">
              <div>
                <div className="eyebrow">The collection</div>
                <h2>Shop all jeans.</h2>
                <p>
                  Browse the catalogue and narrow it down using filters.
                </p>
              </div>
            </div>

            <div className="catalog">
              <aside className="filter">
                <h3>Refine results</h3>

                <label htmlFor="style-filter">Style</label>
                <select
                  id="style-filter"
                  value={styleFilter}
                  onChange={(event) =>
                    setStyleFilter(event.target.value)
                  }
                >
                  <option value="">All styles</option>

                  {availableStyles.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>

                <label htmlFor="brand-filter">Brand</label>
                <select
                  id="brand-filter"
                  value={brandFilter}
                  onChange={(event) =>
                    setBrandFilter(event.target.value)
                  }
                >
                  <option value="">All brands</option>

                  {sortedBrands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>

                <label htmlFor="size-filter">Size</label>
                <select
                  id="size-filter"
                  value={sizeFilter}
                  onChange={(event) =>
                    setSizeFilter(event.target.value)
                  }
                >
                  <option value="">All sizes</option>

                  {availableSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>

                <button className="link" onClick={resetFilters}>
                  Clear filters
                </button>
              </aside>

              <div>
                <div className="searchrow">
                  <input
                    className="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search jeans, style or brand…"
                    aria-label="Search jeans or brand"
                  />

                  <span className="count">
                    {filteredProducts.length} products
                  </span>
                </div>

                {loading && <p>Loading jeans…</p>}

                {loadError && (
                  <p className="error">{loadError}</p>
                )}

                {!loading && !loadError && (
                  <div className="products">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                      />
                    ))}
                  </div>
                )}

                {!loading &&
                  !loadError &&
                  filteredProducts.length === 0 && (
                    <div className="panel">
                      No jeans match those filters.
                      Try clearing a filter.
                    </div>
                  )}
              </div>
            </div>
          </section>
        )}

        {page === 'find' && (
          <section className="view active">
            <div className="head">
              <div>
                <div className="eyebrow">
                  Personalised measurement search
                </div>

                <h2>Find jeans by your measurements.</h2>

                <p>
                  Enter the garment measurements you prefer.
                  TallFit compares your ranges against available sizes.
                </p>
              </div>

              <span className="source">
                MEASUREMENT-LED SEARCH
              </span>
            </div>

            <div className="formlayout">
              <div className="formpanel">
                <div className="units">
                  <button
                    className={unit === 'cm' ? 'on' : ''}
                    onClick={() => setUnit('cm')}
                  >
                    cm
                  </button>

                  <button
                    className={unit === 'in' ? 'on' : ''}
                    onClick={() => setUnit('in')}
                  >
                    in
                  </button>
                </div>

                <h3>Your preferred garment measurements</h3>

                <p>
                  Measure a pair of jeans you already like.
                  Total garment length and inseam are required;
                  waist and rise are optional.
                </p>

                {[
                  {
                    name: 'Total Garment Length',
                    min: totalLengthMin,
                    max: totalLengthMax,
                    setMin: setTotalLengthMin,
                    setMax: setTotalLengthMax,
                    required: true,
                  },
                  {
                    name: 'Inseam',
                    min: inseamMin,
                    max: inseamMax,
                    setMin: setInseamMin,
                    setMax: setInseamMax,
                    required: true,
                  },
                  {
                    name: 'Waist',
                    min: waistMin,
                    max: waistMax,
                    setMin: setWaistMin,
                    setMax: setWaistMax,
                    required: false,
                  },
                  {
                    name: 'Rise',
                    min: riseMin,
                    max: riseMax,
                    setMin: setRiseMin,
                    setMax: setRiseMax,
                    required: false,
                  },
                ].map((field) => (
                  <div className="field" key={field.name}>
                    <label>
                      {field.name}{' '}
                      {!field.required && (
                        <span className="muted">(optional)</span>
                      )}
                      {field.required && ' *'}
                    </label>

                    <div className="fieldgrid">
                      <div>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={field.min}
                          onChange={(event) =>
                            field.setMin(event.target.value)
                          }
                          placeholder={`Minimum (${unit})`}
                        />

                        <small>Minimum ({unit})</small>
                      </div>

                      <div>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={field.max}
                          onChange={(event) =>
                            field.setMax(event.target.value)
                          }
                          placeholder={`Maximum (${unit})`}
                        />

                        <small>Maximum ({unit})</small>
                      </div>
                    </div>
                  </div>
                ))}

                {formError && (
                  <p className="form-message">{formError}</p>
                )}

                <button
                  className="btn"
                  onClick={submitMeasurementForm}
                  disabled={recommendationLoading}
                >
                  {recommendationLoading
                    ? 'Searching product sizes…'
                    : 'Find matching jeans →'}
                </button>
              </div>

              <aside className="note">
                <div className="eyebrow">How this works</div>

                <h3>Start with a garment you trust.</h3>

                <p>
                  Use the same measuring method for your reference
                  pair and the product measurements.
                </p>

                <p>
                  <b>Total garment length and inseam</b> are required.
                  Waist and rise are optional.
                </p>

                <button
                  className="link"
                  onClick={() => navigate('guide')}
                >
                  See the measuring guide →
                </button>
              </aside>
            </div>

            {recommendationLoading && (
              <div className="panel">
                Checking available sizes across the catalogue.
                This may take a few seconds.
              </div>
            )}

            {recommendationError && (
              <div className="panel error">
                {recommendationError}
              </div>
            )}

            {recommendations.length > 0 && (
              <section className="recommendations">
                <div className="head">
                  <div>
                    <div className="eyebrow">
                      Measurement comparison
                    </div>

                    <h2>Jeans recommendations</h2>

<p>
  {recommendations.length} recommendations found,
  including likely fit and likely long.
</p>
                  </div>
                </div>

                <div className="products">
                  {recommendations.map((item) => (
                    <article
                      className="product"
                      key={`${item.product.id}-${item.size.id}`}
                    >
                      <div className="visual">
                        {item.product.imageUrl ? (
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            loading="lazy"
                          />
                        ) : (
                          <div className="denim-placeholder">
                            <div className="denim-legs">
                              <span />
                              <span />
                            </div>
                          </div>
                        )}

                        <span className="tag">{item.verdict.toUpperCase()}</span>
                      </div>

                      <div className="prodtext">
                        <div className="meta">
                          {item.product.brand} · {item.product.style}
                        </div>

                        <h3>{item.product.name}</h3>

                        <p>
                          Recommended size: <b>{item.size.sizeLabel}</b>
                        </p>

                        <p>{item.reason}</p>

                        <div className="prodfoot">
                          <button
                            onClick={() => openProduct(item.product)}
                          >
                            View details →
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </section>
        )}

        {page === 'detail' && selectedProduct && (
          <section className="view active">
            <div className="head">
              <div>
                <button
                  className="link"
                  onClick={() => navigate('catalogue')}
                >
                  ← Back to shop jeans
                </button>

                <div className="eyebrow detail-eyebrow">
                  Product details
                </div>

                <h2>{selectedProduct.name}</h2>

                <p>
                  {selectedProduct.brand} · {selectedProduct.style}
                </p>
              </div>
            </div>

            <div className="detail">
              <div className="detailart">
                {selectedProduct.imageUrl ? (
                  <img
                    src={selectedProduct.imageUrl}
                    alt={selectedProduct.name}
                  />
                ) : (
                  <div className="denim-placeholder large">
                    <div className="denim-legs">
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>

              <div className="panel">
                <div className="eyebrow">Garment overview</div>

                <h3>Compare the garment, not just the label.</h3>

                <div className="spec">
                  <span>Brand</span>
                  <b>{selectedProduct.brand}</b>
                </div>

                <div className="spec">
                  <span>Style</span>
                  <b>{selectedProduct.style}</b>
                </div>

                <div className="spec">
                  <span>Length label</span>
                  <b>{selectedProduct.lengthLabel}</b>
                </div>

                <div className="spec">
                  <span>Total garment length</span>
                  <b>
                    {selectedProduct.totalLengthCm !== null
                      ? formatMeasurement(selectedProduct.totalLengthCm)
                      : 'Not available'}
                  </b>
                </div>

                <div className="spec">
                  <span>Available sizes</span>
                  <b>{sizes.length}</b>
                </div>

                {selectedProduct.productUrl && (
                  <a
                    className="external-link"
                    href={selectedProduct.productUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View brand product page →
                  </a>
                )}
              </div>
            </div>

            <div className="panel compare-panel">
              <h3>Compare a size with your preferences</h3>

              {detailLoading && <p>Loading available sizes…</p>}

              {!detailLoading && sizes.length === 0 && (
                <p>No size measurements are available for this product.</p>
              )}

              {sizes.length > 0 && (
                <>
                  <label htmlFor="size-select">Select size</label>

                  <select
                    id="size-select"
                    value={selectedSizeId}
                    onChange={(event) =>
                      setSelectedSizeId(event.target.value)
                    }
                  >
                    {sizes.map((size) => (
                      <option key={size.id} value={size.id}>
                        {size.sizeLabel}
                      </option>
                    ))}
                  </select>

                  <div className="measurement-list">
  <div className="spec">
    <span>Outseam</span>
    <b>
      {selectedProduct.totalLengthCm != null
        ? formatMeasurement(selectedProduct.totalLengthCm)
        : 'Not available'}
    </b>
  </div>

  {(
    [
      ['Inseam', 'inseam'],
      ['Waist', 'waist'],
      ['Rise', 'rise'],
    ] as const
  ).map(([label, key]) => {
    const measurement = sizes.find(
      (size) => size.id === selectedSizeId,
    )?.measurements[key]

    return (
      <div className="spec" key={key}>
        <span>{label}</span>
        <b>
          {measurement?.valueCm != null
            ? formatMeasurement(measurement.valueCm)
            : 'Not available'}
        </b>
      </div>
    )
  })}
</div>

                  
                </>
              )}

              {compareError && (
                <p className="error">{compareError}</p>
              )}

              {compareResult && (
                <div className="comparison-result">
                  <div className="eyebrow">Comparison result</div>

                  <h3>{compareResult.verdict}</h3>

                  <p>
                    {compareResult.verdict_reason ??
                      compareResult.verdictReason ??
                      compareResult.explanation ??
                      ''}
                  </p>

                  {Array.isArray(compareResult.dimensions) && (
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Dimension</th>
                          <th>Product value</th>
                          <th>Result</th>
                          <th>Explanation</th>
                        </tr>
                      </thead>

                      <tbody>
                        {compareResult.dimensions.map(
                          (dimension: any, index: number) => (
                            <tr
                              key={`${dimension.name}-${index}`}
                            >
                              <td>{dimension.name}</td>

                              <td>
                                {dimension.product_value_cm != null
                                  ? `${Number(dimension.product_value_cm).toFixed(2)} cm`
                                  : dimension.productValue != null
                                    ? `${dimension.productValue} cm`
                                    : 'Not available'}
                              </td>

                              <td>{dimension.status}</td>

                              <td>{dimension.explanation}</td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {page === 'guide' && (
          <section className="view active">
            <div className="head">
              <div>
                <div className="eyebrow">How it works</div>

                <h2>Measure your favourite pair of jeans.</h2>

                <p>
                  Use a pair that fits the way you like. Lay it flat
                  before measuring. TallFit uses garment measurements,
                  not body measurements.
                </p>
              </div>
            </div>

            <div className="panel measurement-panel">
              <div className="eyebrow">Your four measurements</div>

              <h3>Where exactly should you measure?</h3>

              <p>
                Use the illustrated guide below. The markers show
                the garment locations to measure on your jeans.
              </p>

              <div className="measurement-layout">
                <img
                  src="/images/measurement-guide.webp"
                  alt="Jeans measurement guide"
                />

                <div className="measurement-instructions">
                  <article>
                    <h3>1. Waist</h3>

                    <p>
                      Button the jeans and lay the waistband flat.
                      Measure straight across from the left edge
                      to the right edge of the waistband.
                    </p>
                  </article>

                  <article>
                    <h3>2. Rise</h3>

                    <p>
                      Find the point where the inside leg seams meet.
                      Measure up the front of the jeans from that
                      point to the top edge of the waistband.
                    </p>
                  </article>

                  <article>
                    <h3>3. Inseam</h3>

                    <p>
                      Start where the inside leg seams meet at
                      the crotch. Measure down along the inside
                      leg seam to the bottom hem.
                    </p>
                  </article>

                  <article>
                    <h3>4. Total garment length</h3>

                    <p>
                      Lay the jeans flat. Start at the top edge
                      of the waistband and measure down to the
                      bottom hem along the outside length.
                      This is different from inseam.
                    </p>
                  </article>
                </div>
              </div>
            </div>

            <div className="panel">
              <h3>Before entering your measurements</h3>

              <p>
                Keep the jeans flat and use the same method each
                time. Do not convert a flat waist width into a
                circumference. If a product measurement is missing
                or its format is unclear, TallFit should not guess it.
              </p>

              <button
                className="btn"
                onClick={() => navigate('find')}
              >
                Find my jeans →
              </button>
            </div>
          </section>
        )}
      </main>

      <footer>
        <span>© 2026 TallFit</span>
        <span>Made for better-informed denim choices.</span>
      </footer>
    </div>
  )
}

export default App
