
export type MeasurementPreference = {
  min_cm: number
  max_cm: number
  default_applied: boolean
}

export type FitPreferences = {
  inseam: MeasurementPreference
  totalLength: MeasurementPreference
  waist: MeasurementPreference | null
  rise: MeasurementPreference | null
}

export type MeasurementValue = {
  value_cm: number
  original_label: string
  source_type: 'source_linked' | 'synthetic'
}

export type ProductMeasurements = {
  inseam: MeasurementValue | null
  totalLength: MeasurementValue | null
  waist: MeasurementValue | null
  rise: MeasurementValue | null
}

export type Verdict =
  | 'Likely Fit'
  | 'Not Fit'
  | 'Likely Long'
  | 'Cannot Assess'

export type DimensionStatus =
  | 'within_range'
  | 'too_short'
  | 'too_long'
  | 'failed'
  | 'missing'
  | 'not_entered'

export type DimensionResult = {
  name: string
  status: DimensionStatus
  user_min_cm: number | null
  user_max_cm: number | null
  product_value_cm: number | null
  difference_cm: number | null
  explanation: string
}

export type FitResult = {
  verdict: Verdict
  verdict_reason: string
  dimensions: DimensionResult[]
  default_tolerance_applied: boolean
}
