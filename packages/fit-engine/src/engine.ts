import type {
  FitPreferences,
  ProductMeasurements,
  FitResult,
  DimensionResult,
  DimensionStatus,
  MeasurementPreference,
} from './types.js'

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Rounds a number to one decimal place for display only.
 * Never used during calculations.
 */
function roundForDisplay(value: number): number {
  return Math.round(value * 10) / 10
}

/**
 * Converts centimetres to inches for display.
 * Uses exact conversion: 1 inch = 2.54 cm.
 */
function cmToInches(cm: number): number {
  return roundForDisplay(cm / 2.54)
}

/**
 * Calculates the midpoint of a user preference range.
 */
function midpoint(pref: MeasurementPreference): number {
  return (pref.min_cm + pref.max_cm) / 2
}

// ─── Dimension assessment ────────────────────────────────────────────────────

/**
 * Assesses a single dimension and returns a DimensionResult.
 *
 * Rules:
 * - If the user did not enter a preference → not_entered
 * - If the user entered a preference but the product has no value → missing
 * - If the value is within the user range (inclusive) → within_range
 * - For inseam: below min → too_short, above max → too_long
 * - For waist/rise: outside range in either direction → failed
 */
function assessDimension(
  name: string,
  preference: MeasurementPreference | null,
  productValue: number | null,
  isInseam: boolean
): DimensionResult {
  // User did not enter a preference — ignore this dimension entirely
  if (preference === null) {
    return {
      name,
      status: 'not_entered',
      user_min_cm: null,
      user_max_cm: null,
      product_value_cm: productValue,
      difference_cm: null,
      explanation: `No ${name.toLowerCase()} preference entered. Not compared.`,
    }
  }

  // User entered a preference but product has no recorded value
  if (productValue === null) {
    return {
      name,
      status: 'missing',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: null,
      difference_cm: null,
      explanation: `${name} preference entered but this product has no recorded ${name.toLowerCase()} measurement.`,
    }
  }

  // Calculate difference from midpoint of user range
  const mid = midpoint(preference)
  const difference_cm = productValue - mid

  // Value is within the acceptable range (both boundaries inclusive)
  if (productValue >= preference.min_cm && productValue <= preference.max_cm) {
    return {
      name,
      status: 'within_range',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: productValue,
      difference_cm,
      explanation: `${name} of ${roundForDisplay(productValue)} cm is within your preferred range of ${preference.min_cm}–${preference.max_cm} cm.`,
    }
  }

  // Inseam-specific statuses: too_short and too_long
  if (isInseam) {
    if (productValue < preference.min_cm) {
      const shortBy = roundForDisplay(preference.min_cm - productValue)
      return {
        name,
        status: 'too_short',
        user_min_cm: preference.min_cm,
        user_max_cm: preference.max_cm,
        product_value_cm: productValue,
        difference_cm,
        explanation: `Inseam of ${roundForDisplay(productValue)} cm is ${shortBy} cm (${cmToInches(shortBy)} in) shorter than your minimum of ${preference.min_cm} cm.`,
      }
    } else {
      const longBy = roundForDisplay(productValue - preference.max_cm)
      return {
        name,
        status: 'too_long',
        user_min_cm: preference.min_cm,
        user_max_cm: preference.max_cm,
        product_value_cm: productValue,
        difference_cm,
        explanation: `Inseam of ${roundForDisplay(productValue)} cm is ${longBy} cm (${cmToInches(longBy)} in) longer than your maximum of ${preference.max_cm} cm. Hemming may be an option.`,
      }
    }
  }

  // Waist or rise: outside range in either direction → failed
  const direction = productValue < preference.min_cm ? 'below' : 'above'
  const diff = roundForDisplay(Math.abs(productValue - mid))
  return {
    name,
    status: 'failed',
    user_min_cm: preference.min_cm,
    user_max_cm: preference.max_cm,
    product_value_cm: productValue,
    difference_cm,
    explanation: `${name} of ${roundForDisplay(productValue)} cm is ${direction} your preferred range of ${preference.min_cm}–${preference.max_cm} cm (${diff} cm from midpoint).`,
  }
}

// ─── Verdict decision rules ───────────────────────────────────────────────────

/**
 * Applies the five verdict rules in strict priority order.
 * Stops at the first matching rule.
 *
 * Rule 1: Any entered dimension is failed or too_short → Not Fit
 * Rule 2: Any entered dimension is missing → Cannot Assess
 * Rule 3: Inseam is too_long, nothing else failed or missing → Likely Long
 * Rule 4: All entered dimensions are within_range → Likely Fit
 * Rule 5: Fallback → Cannot Assess
 */
function applyVerdictRules(dimensions: DimensionResult[]): {
  verdict: string
  reason: string
} {
  const entered = dimensions.filter(
    (d) => d.status !== 'not_entered'
  )

  // Rule 1 — Not Fit
  const failingDimension = entered.find(
    (d) => d.status === 'failed' || d.status === 'too_short'
  )
  if (failingDimension) {
    return {
      verdict: 'Not Fit',
      reason: `${failingDimension.name} does not meet your preferred range. ${failingDimension.explanation}`,
    }
  }

  // Rule 2 — Cannot Assess (missing data)
  const missingDimensions = entered.filter((d) => d.status === 'missing')
  if (missingDimensions.length > 0) {
    const names = missingDimensions.map((d) => d.name).join(' and ')
    return {
      verdict: 'Cannot Assess',
      reason: `Cannot compare because this product has no recorded measurement for: ${names}.`,
    }
  }

  // Rule 3 — Likely Long
  const inseamResult = dimensions.find((d) => d.name === 'Inseam')
  if (inseamResult?.status === 'too_long') {
    const longBy = inseamResult.product_value_cm !== null &&
      inseamResult.user_max_cm !== null
      ? roundForDisplay(inseamResult.product_value_cm - inseamResult.user_max_cm)
      : 0
    return {
      verdict: 'Likely Long',
      reason: `Inseam exceeds your maximum by ${longBy} cm (${cmToInches(longBy)} in). All other entered measurements are within your preferred ranges.`,
    }
  }

  // Rule 4 — Likely Fit
  const allWithinRange = entered.every((d) => d.status === 'within_range')
  if (allWithinRange) {
    return {
      verdict: 'Likely Fit',
      reason: 'All entered measurements are within your preferred ranges. This is not a fit guarantee.',
    }
  }

  // Rule 5 — Fallback
  return {
    verdict: 'Cannot Assess',
    reason: 'Insufficient measurement data to determine fit.',
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Runs a fit comparison and returns a FitResult.
 *
 * This is a pure function. It has no knowledge of databases,
 * HTTP, or any framework. It receives data and returns data.
 */
export function runFitComparison(
  preferences: FitPreferences,
  measurements: ProductMeasurements
): FitResult {
  // Assess all three dimensions
  const inseamResult = assessDimension(
    'Inseam',
    preferences.inseam,
    measurements.inseam?.value_cm ?? null,
    true
  )

  const waistResult = assessDimension(
    'Waist',
    preferences.waist,
    measurements.waist?.value_cm ?? null,
    false
  )

  const riseResult = assessDimension(
    'Rise',
    preferences.rise,
    measurements.rise?.value_cm ?? null,
    false
  )

  const dimensions: DimensionResult[] = [inseamResult, waistResult, riseResult]

  // Apply verdict rules
  const { verdict, reason } = applyVerdictRules(dimensions)

  return {
    verdict: verdict as import('./types.js').Verdict,
    verdict_reason: reason,
    dimensions,
    default_tolerance_applied: preferences.inseam.default_applied,
  }
}