
import { Router } from 'express'
import { pool } from '../lib/db.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, slug, website_url
       FROM brands
       ORDER BY name`
    )

    res.json(rows)
  } catch (error) {
    console.error('Brands API error:', error)
    res.status(500).json({ error: 'Failed to fetch brands' })
  }
})

export default router
