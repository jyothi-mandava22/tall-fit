
import { Router } from 'express'
import { pool } from '../lib/db.js'

const router = Router()

router.get('/:id/sizes', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT
        ps.id,
        ps.product_id,
        ps.size_label,
        ms.inseam_cm,
        ms.waist_cm,
        ms.rise_cm
       FROM product_sizes ps
       LEFT JOIN measurement_sets ms
         ON ms.product_size_id = ps.id
       WHERE ps.product_id = ?
       ORDER BY ps.size_label`,
      [req.params.id]
    )

    res.json(rows)
  } catch (error) {
    console.error('Product sizes API error:', error)
    res.status(500).json({ error: 'Failed to fetch product sizes' })
  }
})

export default router
