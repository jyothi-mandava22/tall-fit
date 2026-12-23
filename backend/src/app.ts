import express, {
  type ErrorRequestHandler,
} from 'express'
import cors from 'cors'
import brandsRouter from './routes/brands.js'
import productsRouter from './routes/products.js'
import productDetailRouter from './routes/product-detail.js'
import productSizesRouter from './routes/product-sizes.js'
import fitRouter from './routes/fit.js'

const app = express()

const allowedOrigins = (
  process.env['CORS_ORIGIN'] ?? 'http://localhost:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

// Middleware
app.use(cors({ origin: allowedOrigins }))
app.use(express.json({ limit: '10kb' }))

app.use('/api/brands', brandsRouter)
app.use('/api/products', productsRouter)
app.use('/api/products', productDetailRouter)
app.use('/api/products', productSizesRouter)
app.use('/api/fit', fitRouter)

// Health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'tall-fit-api',
  })
})

// Handle unknown routes
app.use((_req, res) => {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'The requested resource was not found.',
    },
  })
})

// Handle unexpected errors
const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  console.error('API ERROR DETAILS:', error)

  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message:
        error instanceof Error
          ? error.message
          : String(error),
    },
  })
}

app.use(errorHandler)
export default app