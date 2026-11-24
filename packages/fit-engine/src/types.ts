// ─── Input types ─────────────────────────────────────────────────────────────

/**
 * A user's preference for one measurement dimension.
 * min_cm and max_cm define the acceptable range.
 * default_applied is true when the ±2cm default tolerance was applied
 * by the frontend (inseam only).
 */
export type MeasurementPreference = {
  min_cm: number
  max_cm: number
  default_applied: boolean
}

/**
 * The user's full set of measurement preferences.
 * inseam is always required.
 * waist and rise are null when the user did not enter a preference.
 */
export type FitPreferences = {
  inseam: MeasurementPreference
  waist: MeasurementPreference | null
  rise: MeasurementPreference | null
}

/**
 * A single measurement value from the product catalogue.
 * value_cm is stored in centimetres.
 * source_type distinguishes real brand data from synthetic data.
 */
export type MeasurementValue = {
  value_cm: number
  original_label: string
  source_type: 'source_linked' | 'synthetic'
}

/**
 * The product's recorded measurements for one size option.
 * Any dimension can be null if the brand did not publish it.
 */
export type ProductMeasurements = {
  inseam: MeasurementValue | null
  waist: MeasurementValue | null
  rise: MeasurementValue | null
}

// ─── Output types ────────────────────────────────────────────────────────────

/**
 * The four possible verdicts.
 * Exactly one is returned per comparison.
 */
export type Verdict =
  | 'Likely Fit'
  | 'Not Fit'
  | 'Likely Long'
  | 'Cannot Assess'

/**
 * The status of a single dimension after assessment.
 *
 * within_range — user entered a preference; product value is within range
 * too_short    — inseam only; product value is below user minimum
 * too_long     — inseam only; product value is above user maximum
 * failed       — waist or rise only; product value is outside user range
 * missing      — user entered a preference; product has no value to compare
 * not_entered  — user did not enter a preference; dimension is ignored
 */
export type DimensionStatus =
  | 'within_range'
  | 'too_short'
  | 'too_long'
  | 'failed'
  | 'missing'
  | 'not_entered'

/**
 * The result for one dimension after comparison.
 * Every FitResult contains exactly three DimensionResults:
 * one for inseam, one for waist, one for rise.
 */
export type DimensionResult = {
  name: string
  status: DimensionStatus
  user_min_cm: number | null
  user_max_cm: number | null
  product_value_cm: number | null
  difference_cm: number | null // product_value_cm minus midpoint of user range
  explanation: string
}

/**
 * The complete result returned by the fit engine for one comparison.
 */
export type FitResult = {
  verdict: Verdict
  verdict_reason: string
  dimensions: DimensionResult[] // always three entries: inseam, waist, rise
  default_tolerance_applied: boolean
}