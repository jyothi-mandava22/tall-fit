
import { Router } from 'express'
import { pool } from '../lib/db.js'

const router = Router()

router.get('/:id', async (req, res) => {
  try {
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
        p.is_active
       FROM products p
       JOIN brands b ON b.id = p.brand_id
       WHERE p.id = ?`,
      [req.params.id]
    )

    const products = rows as any[]

    if (!products.length) {
      return res.status(404).json({ error: 'Product not found' })
    }

    res.json(products[0])
  } catch (error) {
    console.error('Product detail API error:', error)
    res.status(500).json({ error: 'Failed to fetch product' })
  }
})

export default router
