# TallFit
### Jeans Measurement Comparison and Fit Assessment for Tall Women

TALL-FIT is a full-stack web application designed to help tall women find jeans that better match their preferred garment measurements.

Tall women often face challenges finding jeans with suitable inseam, overall length, waist, and rise measurements. Standard sizing may not adequately accommodate taller proportions, while sizing information varies across brands and products.

TALL-FIT addresses this problem by allowing users to compare their preferred measurement ranges against recorded jeans measurements and receive a transparent, rule-based fit assessment.

The application helps users identify products that meet their measurement preferences, products that may be too short or too long, and products for which available measurements are insufficient.

> **Important:** TALL-FIT is a measurement comparison tool, not an AI-based fit prediction system or a fit guarantee.

---


## Table of Contents

- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Fit Comparison Engine](#fit-comparison-engine)
- [Fit Verdicts](#fit-verdicts)
- [Database Design](#database-design)
- [REST API Documentation](#rest-api-documentation)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Data Sources and Provenance](#data-sources-and-provenance)
- [Limitations](#limitations)
- [Future Enhancements](#future-enhancements)
- [Disclaimer](#disclaimer)

---

## Problem Statement

Tall women often struggle to find jeans that accommodate their height and body proportions while maintaining their preferred fit.

Common challenges include:

- Jeans inseams may be shorter than the user's preferred length.
- Standard women's sizing may not adequately accommodate taller proportions.
- Waist, rise, inseam, and overall garment length vary across brands and styles.
- Brand size labels are inconsistent and cannot reliably indicate measurement compatibility.
- Product pages may not publish all garment measurements.
- Finding suitable jeans often requires manually comparing multiple products and brands.

TALL-FIT aims to simplify this process by comparing user-defined measurement preferences with available garment measurements through a transparent rule-based assessment engine.

---

## Project Objectives

1. Help tall women identify jeans that match their preferred garment measurements.
2. Provide a structured database of women's jeans products and available measurements.
3. Compare preferred inseam, total garment length, waist, and rise ranges against product measurements.
4. Support measurement comparisons across brands and products.
5. Identify products that meet preferences, are too short, are likely too long, or cannot be assessed.
6. Handle unavailable measurements without fabricating data.
7. Provide understandable explanations for comparison results.
8. Maintain measurement provenance and distinguish source-linked data from synthetic demonstration data.

---

## Features

### Product and Brand Information

- Retrieve available brands.
- Browse active products.
- Retrieve product details.
- View available product sizes.
- Access recorded garment measurements.

### Measurement-Based Comparison

The comparison engine supports four dimensions:

| Measurement | Purpose |
|---|---|
| Inseam | Compare the inside leg measurement |
| Total Garment Length | Compare the overall jeans length |
| Waist | Compare the recorded garment waist measurement |
| Rise | Compare the recorded rise measurement |

Users provide minimum and maximum preferred ranges.

The engine evaluates available product measurements against those ranges.

### Fit Assessment

The application generates one of the following verdicts:

- Likely Fit
- Not Fit
- Likely Long
- Cannot Assess

### Measurement Provenance

Measurements include source-related information such as:

- Recorded measurement value
- Original measurement label
- Source type
- Measurement dimension

The system distinguishes source-linked measurements from synthetic demonstration measurements.

### Missing Data Handling

When a product measurement is unavailable, the engine reports it as missing rather than treating it as a match.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 |
| Frontend Language | TypeScript |
| Frontend Build Tool | Vite |
| Routing | React Router 6 |
| Styling | CSS, Tailwind CSS |
| Backend | Node.js |
| Backend Framework | Express 4 |
| Backend Language | TypeScript |
| Database | MySQL |
| Database Driver | mysql2 |
| Request Validation | Zod |
| Fit Engine | TypeScript workspace package |
| Testing | Vitest |
| Development Runtime | tsx |
| Package Management | npm workspaces |

---

## System Architecture

TALL-FIT follows a layered architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Zod Request Validation]
    C --> E[MySQL Database]
    C --> F[Fit Engine Package]
    E --> C
    F --> C
    C --> B
    B --> A
```

### Architecture Components

**Frontend**

- Collects user measurement preferences.
- Displays brand and product information.
- Sends API requests.
- Displays comparison results and explanations.

**Backend**

- Exposes REST endpoints.
- Validates incoming comparison requests.
- Retrieves product and measurement data.
- Retrieves measurement provenance.
- Calls the fit engine.
- Returns structured comparison results.

**Database**

- Stores brands, products, product sizes, measurement sets, and provenance records.

**Fit Engine**

- Performs deterministic measurement comparisons.
- Assigns dimension-level statuses.
- Generates a final verdict and explanation.

---

## Fit Comparison Engine

The fit engine is implemented as a separate TypeScript workspace package.

Package location:

`packages/fit-engine`

Main implementation:

`packages/fit-engine/src/engine.ts`

Public exports:

`packages/fit-engine/src/index.ts`

The engine is invoked through:

```typescript
runFitComparison(
  preferences,
  measurements
)
```

### Comparison Logic

Each measurement preference contains:

- Minimum preferred value in centimeters
- Maximum preferred value in centimeters
- Whether a default preference was applied

The engine compares the recorded product measurement against the preferred range.

| Condition | Dimension Status |
|---|---|
| Preference not entered | `not_entered` |
| Product measurement unavailable | `missing` |
| Measurement falls within range | `within_range` |
| Length below preferred minimum | `too_short` |
| Length above preferred maximum | `too_long` |
| Waist or rise outside range | `failed` |

The range boundaries are inclusive.

A measurement exactly equal to the minimum or maximum is considered within range.

### Difference Calculation

The engine calculates the difference between the product measurement and the midpoint of the preferred range.

```text
Preference Midpoint = (Minimum + Maximum) / 2

Difference = Product Measurement - Preference Midpoint
```

The difference is returned in centimeters.

For length measurements, the engine also provides a shorter-than-preferred or longer-than-preferred explanation in centimeters and inches.

---

## Fit Verdicts

The engine applies verdict rules in the following priority order.

| Verdict | Condition |
|---|---|
| Not Fit | Any entered dimension is outside range in a failing status or a length is too short |
| Cannot Assess | No known failing dimension exists, but one or more entered measurements are missing |
| Likely Long | No failing or missing measurements exist, but one or more entered length dimensions exceed the preferred maximum |
| Likely Fit | All entered measurements are within their preferred ranges |
| Cannot Assess | Available information is insufficient to determine fit |

### Verdict Interpretation

**Likely Fit**

All entered and available measurements are within their preferred ranges.

**Not Fit**

At least one known measurement fails the user's preference.

**Likely Long**

At least one length measurement exceeds the user's preferred maximum, while the other entered measurements are within range.

**Cannot Assess**

The available measurements are insufficient to produce a reliable comparison.

The engine prioritizes a known failing measurement over missing data. Therefore, a product can receive a Not Fit verdict even if another entered dimension cannot be assessed.

---

## Database Design

TALL-FIT uses MySQL for persistent storage.

Database schema:

`backend/sql/schema.sql`

Seed data:

`backend/sql/seed.sql`

### Database Tables

| Table | Purpose |
|---|---|
| `brands` | Stores brand information |
| `products` | Stores jeans product information |
| `product_sizes` | Stores available product sizes |
| `measurement_sets` | Stores garment measurements associated with product sizes |
| `measurement_provenance` | Stores provenance for recorded measurements |
| `product_measurement_provenance` | Stores provenance for product-level measurements such as total garment length |

### Database Relationships

```mermaid
erDiagram
    BRANDS ||--o{ PRODUCTS : owns
    PRODUCTS ||--o{ PRODUCT_SIZES : offers
    PRODUCT_SIZES ||--o{ MEASUREMENT_SETS : has
    MEASUREMENT_SETS ||--o{ MEASUREMENT_PROVENANCE : documented_by
    PRODUCTS ||--o{ PRODUCT_MEASUREMENT_PROVENANCE : documented_by
```

### Measurement Storage

Measurements are stored in centimeters.

Measurement records can contain:

- Inseam
- Waist
- Rise
- Original measurement labels
- Source-related information

Product-level total garment length is stored separately from size-specific measurements.

Unavailable measurements are represented as `NULL`.

The system does not infer missing waist or rise measurements from size labels.

---

## REST API Documentation

The backend is implemented using Express.

Application entry point:

`backend/src/app.ts`

Base URL during local development:

`http://localhost:3000`

### 1. Health Check

**Endpoint**

```http
GET /api/health
```

**Response**

```json
{
  "status": "ok",
  "service": "tall-fit-api"
}
```

### 2. Get Brands

**Endpoint**

```http
GET /api/brands
```

Returns available brands.

**Response Fields**

```json
[
  {
    "id": "brand-id",
    "name": "Brand Name",
    "slug": "brand-slug",
    "website_url": "https://example.com"
  }
]
```

### 3. Get Products

**Endpoint**

```http
GET /api/products
```

**Query Parameters**

| Parameter | Default | Description |
|---|---|---|
| `page` | 1 | Page number |
| `page_size` | 50 | Number of products per page |

Maximum page size is 100.

**Example**

```http
GET /api/products?page=1&page_size=20
```

**Response Structure**

```json
{
  "products": [],
  "page": 1,
  "page_size": 20
}
```

The endpoint returns active products ordered by product name.

### 4. Get Product Details

**Endpoint**

```http
GET /api/products/:id
```

Returns the details of a product.

**Response Fields**

- Product ID
- Brand ID
- Brand name
- Product name
- Style
- Product URL
- Length label
- Total garment length in centimeters
- Original total length label
- Active status

Returns `404` when the product does not exist.

### 5. Get Product Sizes

**Endpoint**

```http
GET /api/products/:id/sizes
```

Returns available sizes and recorded measurements for a product.

**Response Fields**

- Product size ID
- Product ID
- Size label
- Inseam in centimeters
- Waist in centimeters
- Rise in centimeters

Missing measurements may be returned as `null`.

### 6. Compare Fit

**Endpoint**

```http
POST /api/fit/compare
```

Evaluates a selected product size against user measurement preferences.

**Example Request**

```json
{
  "product_size_id": "00000000-0000-0000-0000-000000000001",
  "preferences": {
    "inseam": {
      "min_cm": 84,
      "max_cm": 87,
      "default_applied": true
    },
    "totalLength": {
      "min_cm": 108,
      "max_cm": 112,
      "default_applied": false
    },
    "waist": null,
    "rise": null
  }
}
```

**Validation Rules**

- `product_size_id` must be a UUID.
- Minimum and maximum values must be positive finite numbers.
- Inseam maximum must be greater than its minimum.
- Other entered measurement ranges may have equal minimum and maximum values.
- Optional waist and rise preferences may be `null`.
- The comparison request rejects unexpected properties.

**Response Structure**

```json
{
  "data": {
    "product": {
      "id": "product-id",
      "name": "Product Name",
      "brand": "Brand Name",
      "size_label": "Size Label",
      "total_length_cm": 111,
      "total_length_original_label": "Original Label"
    },
    "measurements": {},
    "comparison": {
      "verdict": "Likely Fit",
      "verdict_reason": "All entered measurements are within your preferred ranges. This is not a fit guarantee.",
      "dimensions": [],
      "default_tolerance_applied": true
    },
    "disclaimer": "This is not a fit guarantee."
  }
}
```

The measurements and comparison objects contain detailed measurement values, statuses, differences, and explanations.

**Error Responses**

| Status | Meaning |
|---|---|
| 400 | Invalid comparison request |
| 404 | Product size not found |
| 500 | Unexpected server error |

---

## Project Structure

```text
TALL-FIT/
│
├── frontend/
│   └── src/
│       ├── App.tsx
│       └── ...
│
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── index.ts
│   │   ├── lib/
│   │   └── routes/
│   │       ├── brands.ts
│   │       ├── products.ts
│   │       ├── product-detail.ts
│   │       ├── product-sizes.ts
│   │       └── fit.ts
│   │
│   └── sql/
│       ├── schema.sql
│       └── seed.sql
│
├── packages/
│   └── fit-engine/
│       └── src/
│           ├── engine.ts
│           ├── index.ts
│           └── types.ts
│
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jyothi-mandava22/tall-fit.git
```

Navigate to the project:

```bash
cd tall-fit
```

### 2. Install Dependencies

```bash
npm install
```

This installs dependencies for the configured npm workspaces.

### 3. Configure MySQL

Create a MySQL database and configure the backend connection using the environment variables expected by:

`backend/src/lib/db.ts`

Configure the database credentials and connection settings before starting the backend.

### 4. Initialize the Database

Use the project's database migration and seed scripts.

```bash
npm run db:migrate
npm run db:seed
```

The schema and seed SQL files are located in:

```text
backend/sql/schema.sql
backend/sql/seed.sql
```

### 5. Configure CORS

The backend defaults to:

```text
http://localhost:5173
```

The `CORS_ORIGIN` environment variable can be configured with one or more comma-separated origins.

---

## Running the Application

Run the frontend and backend in separate terminals.

### Terminal 1: Backend

```bash
npm run dev:backend
```

### Terminal 2: Frontend

```bash
npm run dev:frontend
```

### Development Fit Engine

```bash
npm run dev:engine
```

The frontend and backend must be configured to communicate with the correct local API URL.

---

## Testing

TALL-FIT includes a dedicated test suite for the fit engine.

### Run Fit Engine Tests

```bash
npm run test:engine
```

The fit engine test suite contains 35 tests and has passed during project verification.

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
```

The frontend production build has passed during project verification.

> Fit-engine unit tests do not establish that the complete frontend, backend, and live MySQL database have passed end-to-end testing.

---

## Data Sources and Provenance

TALL-FIT uses structured product and measurement data.

The current seeded dataset contains:

- 6 Deniverse products
- 28 product-size records

The seeded dataset includes recorded inseam and product-level length values.

Waist and rise measurements are unavailable in the current seed dataset and are represented as `NULL`.

The application preserves original measurement labels and provenance information where available.

Synthetic demonstration measurements must be clearly distinguished from measurements recorded from actual product sources.

Data collection must respect brand permissions, attribution requirements, and applicable usage restrictions.

---

## Limitations

The current implementation has the following limitations:

1. The fit verdict is based on measurement range comparisons, not physical garment fitting.
2. Fabric stretch, material composition, body shape, and personal wearing preferences are not modeled.
3. The seeded dataset does not contain complete waist and rise measurements.
4. Missing measurements can result in a Cannot Assess verdict.
5. Product size labels alone cannot establish measurement compatibility.
6. The application does not guarantee that a product will fit a user.
7. Complete end-to-end testing with the live database has not been established by the engine test results alone.

---

## Future Enhancements

Potential future improvements include:

- Expand the verified product measurement dataset.
- Collect additional waist and rise measurements with provenance.
- Improve handling of measurement uncertainty.
- Add filtering and sorting across products and brands.
- Add product comparison views.
- Improve measurement collection and source validation.
- Add automated integration tests for frontend, backend, and database interactions.
- Improve fit explanations with clearer measurement visualizations.
- Explore fabric stretch and garment style as additional comparison factors.
- Add user profiles to store measurement preferences.

---

## Disclaimer

TALL-FIT is an independent measurement comparison application and is not affiliated with any clothing brand.

The application provides measurement-based assessments and does not guarantee garment fit.

Source-linked measurements are manually recorded from publicly available brand pages. Data accuracy is not guaranteed.

Synthetic products contain fictional measurements created for demonstration purposes only and do not represent any real product.

Users should verify product measurements with the respective brand or seller before making a purchase.

---

## Author

**TALL-FIT — Jeans Measurement Comparison and Fit Assessment for Tall Users**

Developed as a full-stack software project using React, TypeScript, Node.js, Express, MySQL, and a dedicated measurement comparison engine.