import { describe, it, expect } from 'vitest'
import { runFitComparison } from '../src/engine.js'
import type { FitPreferences, ProductMeasurements } from '../src/types.js'

function inseamOnly(min: number, max: number, defaultApplied = false): FitPreferences {
  return {
    inseam: { min_cm: min, max_cm: max, default_applied: defaultApplied },
    totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    waist: null,
    rise: null,
  }
}

function measurements(
  inseam: number | null,
  waist: number | null = null,
  rise: number | null = null,
  totalLength: number | null = 105
): ProductMeasurements {
  return {
    inseam: inseam !== null
      ? { value_cm: inseam, original_label: 'Inseam', source_type: 'synthetic' }
      : null,

    totalLength: totalLength !== null
      ? { value_cm: totalLength, original_label: 'Total length', source_type: 'synthetic' }
      : null,

    waist: waist !== null
      ? { value_cm: waist, original_label: 'Waist', source_type: 'synthetic' }
      : null,

    rise: rise !== null
      ? { value_cm: rise, original_label: 'Rise', source_type: 'synthetic' }
      : null,
  }
}


describe('Group A — Inseam only', () => {
  it('A1: inseam within range → Likely Fit, difference_cm = 0', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(82))
    expect(result.verdict).toBe('Likely Fit')
    expect(result.dimensions[0].status).toBe('within_range')
    expect(result.dimensions[0].difference_cm).toBe(0)
  })

  it('A2: inseam exactly at minimum → Likely Fit', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(80))
    expect(result.verdict).toBe('Likely Fit')
    expect(result.dimensions[0].status).toBe('within_range')
  })

  it('A3: inseam exactly at maximum → Likely Fit', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(84))
    expect(result.verdict).toBe('Likely Fit')
    expect(result.dimensions[0].status).toBe('within_range')
  })

  it('A4: inseam below minimum → Not Fit', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(79))
    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[0].status).toBe('too_short')
  })

  it('A5: inseam above maximum → Likely Long, difference_cm = +3', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(85))
    expect(result.verdict).toBe('Likely Long')
    expect(result.dimensions[0].status).toBe('too_long')
    expect(result.dimensions[0].difference_cm).toBe(3)
  })

  it('reports midpoint deviation while explaining excess beyond the range boundary', () => {
    const result = runFitComparison(
      inseamOnly(81, 86),
      measurements(86.36)
    )

    expect(result.verdict).toBe('Likely Long')
    expect(result.dimensions[0].status).toBe('too_long')
    expect(result.dimensions[0].difference_cm).toBeCloseTo(2.86, 2)
    expect(result.dimensions[0].explanation).toContain('0.4 cm')
    expect(result.dimensions[0].explanation).toContain('longer than your maximum preference')
  })

  it('A6: inseam missing → Cannot Assess', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(null))
    expect(result.verdict).toBe('Cannot Assess')
    expect(result.dimensions[0].status).toBe('missing')
  })

  it('A7: inseam well below minimum → Not Fit', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(76))
    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[0].status).toBe('too_short')
  })

  it('A8: inseam well above maximum → Likely Long', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(92))
    expect(result.verdict).toBe('Likely Long')
    expect(result.dimensions[0].status).toBe('too_long')
  })
})


describe('Group B — Inseam + waist', () => {
  function inseamAndWaist(
    inseamMin: number, inseamMax: number,
    waistMin: number, waistMax: number
  ): FitPreferences {
    return {
      inseam: { min_cm: inseamMin, max_cm: inseamMax, default_applied: false },
      waist: { min_cm: waistMin, max_cm: waistMax, default_applied: false },
      rise: null,
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
  }

  it('B1: both within range → Likely Fit', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(82, 77))
    expect(result.verdict).toBe('Likely Fit')
  })

  it('B2: inseam too_short, waist passes → Not Fit', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(79, 77))
    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[0].status).toBe('too_short')
  })

  it('B3: inseam too_long, waist missing → Cannot Assess', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(86, null))
    expect(result.verdict).toBe('Cannot Assess')
    expect(result.dimensions[2].status).toBe('missing')
  })

  it('B4: inseam too_long, waist passes → Likely Long', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(86, 77))
    expect(result.verdict).toBe('Likely Long')
  })

  it('B5: inseam passes, waist missing → Cannot Assess', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(82, null))
    expect(result.verdict).toBe('Cannot Assess')
  })

  it('B6: inseam too_long, waist fails → Not Fit', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(86, 80))
    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[2].status).toBe('failed')
  })

  it('B7: both missing → Cannot Assess', () => {
    const result = runFitComparison(inseamAndWaist(80, 84, 76, 78), measurements(null, null))
    expect(result.verdict).toBe('Cannot Assess')
  })
})

describe('Group C — Inseam + rise', () => {
  function inseamAndRise(
    inseamMin: number, inseamMax: number,
    riseMin: number, riseMax: number
  ): FitPreferences {
    return {
      inseam: { min_cm: inseamMin, max_cm: inseamMax, default_applied: false },
      waist: null,
      rise: { min_cm: riseMin, max_cm: riseMax, default_applied: false },
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
  }

  it('C1: both within range → Likely Fit', () => {
    const result = runFitComparison(inseamAndRise(80, 84, 27, 30), measurements(82, null, 28))
    expect(result.verdict).toBe('Likely Fit')
  })

  it('C2: inseam too_long, rise missing → Cannot Assess', () => {
    const result = runFitComparison(inseamAndRise(80, 84, 27, 30), measurements(86, null, null))
    expect(result.verdict).toBe('Cannot Assess')
  })

  it('C3: inseam too_long, rise passes → Likely Long', () => {
    const result = runFitComparison(inseamAndRise(80, 84, 27, 30), measurements(86, null, 28))
    expect(result.verdict).toBe('Likely Long')
  })

  it('C4: inseam passes, rise fails → Not Fit', () => {
    const result = runFitComparison(inseamAndRise(80, 84, 27, 30), measurements(82, null, 26))
    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[3].status).toBe('failed')
  })
})

describe('Group D — All three entered', () => {
  const allThree: FitPreferences = {
    inseam: { min_cm: 80, max_cm: 84, default_applied: false },
    waist: { min_cm: 76, max_cm: 78, default_applied: false },
    rise: { min_cm: 27, max_cm: 30, default_applied: false },
    totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
  }

  it('D1: all pass → Likely Fit', () => {
    const result = runFitComparison(allThree, measurements(82, 77, 28))
    expect(result.verdict).toBe('Likely Fit')
  })

  it('D2: inseam too_long, waist and rise pass → Likely Long', () => {
    const result = runFitComparison(allThree, measurements(86, 77, 28))
    expect(result.verdict).toBe('Likely Long')
  })

  it('D3: inseam too_long, rise missing, waist passes → Cannot Assess', () => {
    const result = runFitComparison(allThree, measurements(86, 77, null))
    expect(result.verdict).toBe('Cannot Assess')
  })

  it('D4: inseam too_long, waist missing, rise passes → Cannot Assess', () => {
    const result = runFitComparison(allThree, measurements(86, null, 28))
    expect(result.verdict).toBe('Cannot Assess')
  })

  it('D5: inseam too_short, waist and rise pass → Not Fit', () => {
    const result = runFitComparison(allThree, measurements(79, 77, 28))
    expect(result.verdict).toBe('Not Fit')
  })
})

describe('Group E — Unit conversion', () => {
  it('E1: 32 inches as 81.28 cm with ±2 default, product 82 cm → Likely Fit', () => {
    const prefs: FitPreferences = {
      inseam: { min_cm: 79.28, max_cm: 83.28, default_applied: true },
      waist: null,
      rise: null,
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
    const result = runFitComparison(prefs, measurements(82))
    expect(result.verdict).toBe('Likely Fit')
  })

  it('E2: 32 inches as 81.28 cm with ±2 default, product 79 cm → Not Fit', () => {
    const prefs: FitPreferences = {
      inseam: { min_cm: 79.28, max_cm: 83.28, default_applied: true },
      waist: null,
      rise: null,
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
    const result = runFitComparison(prefs, measurements(79))
    expect(result.verdict).toBe('Not Fit')
  })
})

describe('Group F — Default tolerance flag', () => {
  it('F1 and F2: same range produces same verdict regardless of default_applied', () => {
    const withDefault: FitPreferences = {
      inseam: { min_cm: 80, max_cm: 84, default_applied: true },
      waist: null,
      rise: null,
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
    const withoutDefault: FitPreferences = {
      inseam: { min_cm: 80, max_cm: 84, default_applied: false },
      waist: null,
      rise: null,
      totalLength: { min_cm: 100, max_cm: 110, default_applied: false },
    }
    const r1 = runFitComparison(withDefault, measurements(82))
    const r2 = runFitComparison(withoutDefault, measurements(82))
    expect(r1.verdict).toBe(r2.verdict)
    expect(r1.default_tolerance_applied).toBe(true)
    expect(r2.default_tolerance_applied).toBe(false)
  })
})


describe('FitResult always contains four DimensionResults', () => {
  it('inseam only: total length is assessed; waist and rise are not entered', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(82))

    expect(result.dimensions).toHaveLength(4)
    expect(result.dimensions[1].status).toBe('within_range')
    expect(result.dimensions[2].status).toBe('not_entered')
    expect(result.dimensions[3].status).toBe('not_entered')
  })

  it('not_entered dimensions have null preference and difference values', () => {
    const result = runFitComparison(inseamOnly(80, 84), measurements(82))
    const waist = result.dimensions[2]

    expect(waist.user_min_cm).toBeNull()
    expect(waist.user_max_cm).toBeNull()
    expect(waist.difference_cm).toBeNull()
  })
})

describe('Group G — Required total garment length', () => {
  const preferences: FitPreferences = {
    inseam: { min_cm: 80, max_cm: 84, default_applied: false },
    totalLength: { min_cm: 110, max_cm: 115, default_applied: false },
    waist: null,
    rise: null,
  }

  it('G1: total length within range → Likely Fit', () => {
    const result = runFitComparison(preferences, measurements(82, null, null, 112))

    expect(result.verdict).toBe('Likely Fit')
    expect(result.dimensions[1].status).toBe('within_range')
  })

  it('G2: total length below minimum → Not Fit', () => {
    const result = runFitComparison(preferences, measurements(82, null, null, 109))

    expect(result.verdict).toBe('Not Fit')
    expect(result.dimensions[1].status).toBe('too_short')
  })

  it('G3: total length above maximum → Likely Long', () => {
    const result = runFitComparison(preferences, measurements(82, null, null, 116))

    expect(result.verdict).toBe('Likely Long')
    expect(result.dimensions[1].status).toBe('too_long')
  })

  it('G4: total length missing → Cannot Assess', () => {
    const result = runFitComparison(preferences, measurements(82, null, null, null))

    expect(result.verdict).toBe('Cannot Assess')
    expect(result.dimensions[1].status).toBe('missing')
  })

  it('G5: total length too long but inseam too short → Not Fit', () => {
    const result = runFitComparison(preferences, measurements(79, null, null, 116))

    expect(result.verdict).toBe('Not Fit')
  })

  it('G6: total length preference is always assessed', () => {
    const result = runFitComparison(preferences, measurements(82, null, null, 112))

    expect(result.dimensions[1].name).toBe('Total garment length')
    expect(result.dimensions[1].status).not.toBe('not_entered')
  })
})
