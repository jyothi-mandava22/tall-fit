
import { Router } from 'express'
import { z } from 'zod'
import { runFitComparison } from '@tall-fit/fit-engine'
import type {
  FitPreferences,
  ProductMeasurements,
} from '@tall-fit/fit-engine'
import { pool } from '../lib/db.js'
import type { RowDataPacket } from 'mysql2'

const router = Router()

const inseamPreferenceSchema = z.object({
  min_cm: z.number().finite().positive(),
  max_cm: z.number().finite().positive(),
  default_applied: z.boolean(),
}).strict().refine(
  (value) => value.max_cm > value.min_cm,
  { message: 'Inseam maximum must be greater than minimum.' },
)

const optionalPreferenceSchema = z.object({
  min_cm: z.number().finite().positive(),
  max_cm: z.number().finite().positive(),
  default_applied: z.literal(false),
}).strict().refine(
  (value) => value.max_cm >= value.min_cm,
  { message: 'Maximum must be greater than or equal to minimum.' },
)

const requestSchema = z.object({
  product_size_id: z.string().uuid(),
  preferences: z.object({
    inseam: inseamPreferenceSchema,
    totalLength: optionalPreferenceSchema,
    waist: optionalPreferenceSchema.nullable(),
    rise: optionalPreferenceSchema.nullable(),
  }).strict(),
}).strict()

interface FitRow extends RowDataPacket {
  sizeId: string
  sizeLabel: string
  productId: string
  productName: string
  totalLengthCm: number | null
  totalLengthOriginalLabel: string | null
  brandName: string
  measurementId: string | null
  inseamCm: number | null
  waistCm: number | null
  riseCm: number | null
  inseamOriginalLabel: string | null
  waistOriginalLabel: string | null
  riseOriginalLabel: string | null
}

interface ProvenanceRow extends RowDataPacket {
  dimension: string
  sourceType: string
}

interface LengthProvenanceRow extends RowDataPacket {
  sourceType: string
}

router.post('/compare', async (req, res, next) => {
  try {
    const parsed = requestSchema.safeParse(req.body)

    if (!parsed.success) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid comparison request.',
          details: parsed.error.flatten(),
        },
      })
      return
    }

    const { product_size_id, preferences } = parsed.data

    const [rows] = await pool.execute<FitRow[]>(
      `SELECT
         ps.id AS sizeId,
         ps.size_label AS sizeLabel,
         p.id AS productId,
         p.name AS productName,
         p.total_length_cm AS totalLengthCm,
         p.total_length_original_label AS totalLengthOriginalLabel,
         b.name AS brandName,
         ms.id AS measurementId,
         ms.inseam_cm AS inseamCm,
         ms.waist_cm AS waistCm,
         ms.rise_cm AS riseCm,
         ms.inseam_original_label AS inseamOriginalLabel,
         ms.waist_original_label AS waistOriginalLabel,
         ms.rise_original_label AS riseOriginalLabel
       FROM product_sizes ps
       JOIN products p ON p.id = ps.product_id
       JOIN brands b ON b.id = p.brand_id
       LEFT JOIN measurement_sets ms
         ON ms.product_size_id = ps.id
       WHERE ps.id = ?
         AND p.is_active = 1
       LIMIT 1`,
      [product_size_id],
    )

    const productSize = rows[0]

    if (!productSize) {
      res.status(404).json({
        error: {
          code: 'PRODUCT_SIZE_NOT_FOUND',
          message: 'The requested product size was not found.',
        },
      })
      return
    }

    let provenance: ProvenanceRow[] = []

    if (productSize.measurementId) {
      const [provenanceRows] = await pool.execute<ProvenanceRow[]>(
        `SELECT
           dimension,
           source_type AS sourceType
         FROM measurement_provenance
         WHERE measurement_set_id = ?`,
        [productSize.measurementId],
      )

      provenance = provenanceRows
    }

    const getMeasurement = (
      dimension: string,
      valueCm: number | null,
      originalLabel: string | null,
    ) => {
      if (valueCm === null) {
        return null
      }

      const source = provenance.find(
        (item) => item.dimension === dimension,
      )

      if (!source || !originalLabel) {
        throw new Error(
          `Incomplete ${dimension} measurement data for product size ${productSize.sizeId}`,
        )
      }

      return {
        value_cm: valueCm,
        original_label: originalLabel,
        source_type:
          source.sourceType === 'SOURCE_LINKED'
            ? 'source_linked' as const
            : 'synthetic' as const,
      }
    }

    let totalLength: ProductMeasurements['totalLength'] = null

   if (productSize.totalLengthCm !== null) {
  const [lengthSources] =
    await pool.execute<LengthProvenanceRow[]>(
      `SELECT
         source_type AS sourceType
       FROM product_measurement_provenance
       WHERE product_id = ?
       ORDER BY collected_at ASC
       LIMIT 1`,
      [productSize.productId],
    )

  const lengthSource = lengthSources[0]

  if (
    !productSize.totalLengthOriginalLabel ||
    !lengthSource
  ) {
    throw new Error(
      `Incomplete total length source information for product ${productSize.productId}`,
    )
  }

  totalLength = {
    value_cm: productSize.totalLengthCm,
    original_label: productSize.totalLengthOriginalLabel,
    source_type:
      lengthSource.sourceType === 'SOURCE_LINKED'
        ? 'source_linked' as const
        : 'synthetic' as const,
  }
}

    const measurements: ProductMeasurements = {
      inseam: getMeasurement(
        'INSEAM',
        productSize.inseamCm,
        productSize.inseamOriginalLabel,
      ),
      totalLength,
      waist: getMeasurement(
        'WAIST',
        productSize.waistCm,
        productSize.waistOriginalLabel,
      ),
      rise: getMeasurement(
        'RISE',
        productSize.riseCm,
        productSize.riseOriginalLabel,
      ),
    }

    const fitPreferences: FitPreferences = preferences

    const result = runFitComparison(
      fitPreferences,
      measurements,
    )

    res.status(200).json({
      data: {
        product: {
          id: productSize.productId,
          name: productSize.productName,
          brand: productSize.brandName,
          size_label: productSize.sizeLabel,
          total_length_cm: productSize.totalLengthCm,
          total_length_original_label:
            productSize.totalLengthOriginalLabel,
        },
        measurements,
        comparison: result,
        disclaimer:
          'This is not a fit guarantee. This application is not affiliated with any brand. Source-linked measurements are manually recorded from publicly available brand pages; data accuracy is not guaranteed. Synthetic products contain fictional measurements created for demonstration purposes only and do not represent any real product.',
      },
    })
  } catch (error) {
    next(error)
  }
})

export default router
