import 'dotenv/config'
import { pool } from './lib/db.js'

async function testDb() {
  const [rows] = await pool.query(
    `SELECT
       DATABASE() AS dbName,
       @@hostname AS host,
       @@port AS port,
       COUNT(*) AS provenanceCount
     FROM product_measurement_provenance
     WHERE product_id = '20000000-0000-0000-0000-000000000001'`,
  )

  console.log(rows)

  await pool.end()
}

testDb().catch(console.error)