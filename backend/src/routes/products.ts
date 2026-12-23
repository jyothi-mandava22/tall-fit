
import { Router } from 'express'
import { pool } from '../lib/db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1)

    const pageSize = Math.min(
      100,
      Math.max(1, Number(req.query.page_size) || 50)
    )

    const offset = (page - 1) * pageSize

    const [rows] = await pool.query(
      `SELECT
        p.id,
        p.brand_id,
        b.name AS brand_name,
        p.name,
        p.style,
        p.product_url,
        p.length_label,
        p.total_length_cm,
        p.total_length_original_label,
        p.is_active,
        p.image_url AS image_url
      FROM products p
      JOIN brands b ON b.id = p.brand_id
      WHERE p.is_active = 1
      ORDER BY p.name
      LIMIT ? OFFSET ?`,
      [pageSize, offset]
    )

    res.json({
      products: rows,
      page,
      page_size: pageSize,
    })
  } catch (error) {
    console.error('Products API error:', error)

    res.status(500).json({
      error: 'Failed to fetch products',
    })
  }
})

export default router
