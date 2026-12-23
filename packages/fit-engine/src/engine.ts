
import type {
  FitPreferences,
  ProductMeasurements,
  FitResult,
  DimensionResult,
  MeasurementPreference,
} from './types.js'

function roundForDisplay(value: number): number {
  return Math.round(value * 10) / 10
}

function cmToInches(cm: number): number {
  return roundForDisplay(cm / 2.54)
}

function midpoint(pref: MeasurementPreference): number {
  return (pref.min_cm + pref.max_cm) / 2
}

function assessDimension(
  name: string,
  preference: MeasurementPreference | null,
  productValue: number | null,
  isLength: boolean,
): DimensionResult {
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

  if (productValue === null) {
    return {
      name,
      status: 'missing',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: null,
      difference_cm: null,
      explanation: `${name} preference entered, but this product has no recorded ${name.toLowerCase()} measurement.`,
    }
  }

  const mid = midpoint(preference)
  const difference = productValue - mid

  if (
    productValue >= preference.min_cm &&
    productValue <= preference.max_cm
  ) {
    return {
      name,
      status: 'within_range',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: productValue,
      difference_cm: difference,
      explanation: `${name} of ${roundForDisplay(productValue)} cm is within your preferred range of ${preference.min_cm}–${preference.max_cm} cm.`,
    }
  }

  if (isLength && productValue < preference.min_cm) {
    const shortBy = roundForDisplay(preference.min_cm - productValue)

    return {
      name,
      status: 'too_short',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: productValue,
      difference_cm: difference,
      explanation: `${name} is ${shortBy} cm (${cmToInches(shortBy)} in) shorter than your minimum preference.`,
    }
  }

  if (isLength && productValue > preference.max_cm) {
    const longBy = roundForDisplay(productValue - preference.max_cm)

    return {
      name,
      status: 'too_long',
      user_min_cm: preference.min_cm,
      user_max_cm: preference.max_cm,
      product_value_cm: productValue,
      difference_cm: difference,
      explanation: `${name} is ${longBy} cm (${cmToInches(longBy)} in) longer than your maximum preference.`,
    }
  }

  const direction = productValue < preference.min_cm ? 'below' : 'above'

  return {
    name,
    status: 'failed',
    user_min_cm: preference.min_cm,
    user_max_cm: preference.max_cm,
    product_value_cm: productValue,
    difference_cm: difference,
    explanation: `${name} of ${roundForDisplay(productValue)} cm is ${direction} your preferred range of ${preference.min_cm}–${preference.max_cm} cm.`,
  }
}

function applyVerdictRules(dimensions: DimensionResult[]): {
  verdict: FitResult['verdict']
  reason: string
} {
  const entered = dimensions.filter(
    (dimension) => dimension.status !== 'not_entered',
  )

  const failingDimension = entered.find(
    (dimension) =>
      dimension.status === 'failed' ||
      dimension.status === 'too_short',
  )

  if (failingDimension) {
    return {
      verdict: 'Not Fit',
      reason: `${failingDimension.name} does not meet your preferred range. ${failingDimension.explanation}`,
    }
  }

  const missingDimensions = entered.filter(
    (dimension) => dimension.status === 'missing',
  )

  if (missingDimensions.length > 0) {
    const names = missingDimensions
      .map((dimension) => dimension.name)
      .join(' and ')

    return {
      verdict: 'Cannot Assess',
      reason: `Cannot compare because this product has no recorded measurement for: ${names}.`,
    }
  }

  const longDimensions = entered.filter(
    (dimension) => dimension.status === 'too_long',
  )

  if (longDimensions.length > 0) {
    const names = longDimensions
      .map((dimension) => dimension.name)
      .join(' and ')

    return {
      verdict: 'Likely Long',
      reason: `${names} exceed your preferred maximum. All other entered measurements are within your preferred ranges.`,
    }
  }

  if (entered.every((dimension) => dimension.status === 'within_range')) {
    return {
      verdict: 'Likely Fit',
      reason: 'All entered measurements are within your preferred ranges. This is not a fit guarantee.',
    }
  }

  return {
    verdict: 'Cannot Assess',
    reason: 'Insufficient measurement data to determine fit.',
  }
}

export function runFitComparison(
  preferences: FitPreferences,
  measurements: ProductMeasurements,
): FitResult {
  const dimensions: DimensionResult[] = [
    assessDimension(
      'Inseam',
      preferences.inseam,
      measurements.inseam?.value_cm ?? null,
      true,
    ),
    assessDimension(
      'Total garment length',
      preferences.totalLength,
      measurements.totalLength?.value_cm ?? null,
      true,
    ),
    assessDimension(
      'Waist',
      preferences.waist,
      measurements.waist?.value_cm ?? null,
      false,
    ),
    assessDimension(
      'Rise',
      preferences.rise,
      measurements.rise?.value_cm ?? null,
      false,
    ),
  ]

  const { verdict, reason } = applyVerdictRules(dimensions)

  return {
    verdict,
    verdict_reason: reason,
    dimensions,
    default_tolerance_applied: preferences.inseam.default_applied,
  }
}
