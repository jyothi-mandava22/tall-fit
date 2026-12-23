import { describe, it, expect } from 'vitest'
import request from 'supertest'
import app from './app.js'

describe('TALL-FIT API', () => {
  it('returns a healthy status from GET /api/health', async () => {
    const response = await request(app).get('/api/health')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({
      status: 'ok',
      service: 'tall-fit-api',
    })
  })

  it('returns 404 for an unknown route', async () => {
    const response = await request(app).get('/api/unknown-route')

    expect(response.status).toBe(404)
    expect(response.body.error.code).toBe('NOT_FOUND')
  })

  it('rejects an invalid fit comparison request with 400', async () => {
    const response = await request(app)
      .post('/api/fit/compare')
      .send({ invalid: true })

    expect(response.status).toBe(400)
    expect(response.body.error.code).toBe('VALIDATION_ERROR')
  })
})
