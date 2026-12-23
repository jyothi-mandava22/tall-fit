# TALL-FIT – Jeans Measurement Comparison for Tall Women
 
> A full-stack web application that compares a user's preferred measurement ranges with recorded jeans measurements and returns a transparent, rule-based fit assessment.
 
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express%204-339933?logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested%20with-Vitest-6E9F18?logo=vitest&logoColor=white)
[![TALL-FIT CI](https://github.com/jyothi-mandava22/tall-fit/actions/workflows/ci.yml/badge.svg)](https://github.com/jyothi-mandava22/tall-fit/actions/workflows/ci.yml)
 
> **Note:** TALL-FIT is a measurement comparison tool. It is not an AI-based fit predictor or a fit guarantee.
 
---
 
## 📊 Project Snapshot
 
| Component | Implementation |
|---|---|
| Comparison Method | Deterministic, rule-based range matching |
| Dimensions | Inseam, total length, waist, rise |
| Verdicts | Likely Fit, Not Fit, Likely Long, Cannot Assess |
| Current Dataset | 6 Deniverse products, 28 product-size records |
| Available Measurements | Inseam, total garment length and waist; rise unavailable |
| Fit Engine Tests | 36 passing |
| Backend API Tests | 3 passing |
| Frontend Tests | No test files currently implemented |
| CI | GitHub Actions: tests, typecheck and production build |
 
---
 
## Table of Contents
 
- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Tools & Technologies](#tools--technologies)
- [Fit Engine](#fit-engine)
- [Data & Provenance](#data--provenance)
- [Project Structure](#project-structure)
- [How to Run This Project](#how-to-run-this-project)
- [API Overview](#api-overview)
- [Testing & CI](#testing--ci)
- [Limitations & Future Work](#limitations--future-work)
- [Author](#author)
- [Disclaimer](#disclaimer)
 
---
 
## Overview
 
Tall women often struggle to find jeans with a suitable inseam, length, waist and rise. Size labels vary across brands and do not reliably indicate measurements, so shoppers end up comparing products by hand.
 
TALL-FIT lets users enter preferred ranges and see which products meet them, which are too short or likely too long, and which lack the data to judge.
 
## Key Features
 
- **Product browsing:** brands, products, sizes and recorded garment measurements.
- **Range-based comparison:** minimum and maximum preferences per dimension.
- **Explained verdicts:** dimension-level status and differences from the preferred range.
- **Honest missing data:** unavailable values stay `NULL` and are never inferred from size labels.
- **Provenance:** original labels and source details are kept where available.
- **Automated CI:** GitHub Actions runs the test suites, typechecks the project and creates a production build on pushes and pull requests to `master`.
 
---
 
## System Architecture
 
```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B <--> C[Express REST API]
    C --> D[Zod Validation]
    C <--> E[MySQL Database]
    C <--> F[Fit Engine Package]
```
 
| Component | Responsibility |
|---|---|
| Frontend | Collects preferences and displays results |
| Backend | Validates requests, retrieves data, calls the engine |
| Database | Stores brands, products, sizes, measurements and provenance |
| Fit Engine | Compares measurements and generates the verdict |
 
## Tools & Technologies
 
| Category | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Router 6, Tailwind CSS |
| Backend | Node.js, Express 4, TypeScript |
| Database | MySQL, mysql2 |
| Validation | Zod |
| Testing | Vitest, Supertest |
| CI | GitHub Actions |
| Tooling | npm workspaces, tsx |
 
---
 
## Fit Engine
 
The engine is a separate TypeScript workspace package (`packages/fit-engine`), called through `runFitComparison(preferences, measurements)`.
 
### Dimension Status
 
| Condition | Status |
|---|---|
| Preference not entered | `not_entered` |
| Product measurement unavailable | `missing` |
| Within range (boundaries included) | `within_range` |
| Length below minimum | `too_short` |
| Length above maximum | `too_long` |
| Waist or rise outside range | `failed` |
 
Differences are reported in centimetres, measured from the midpoint of the preferred range. Length explanations are also given in inches.
 
### Verdicts (in priority order)
 
| Verdict | Condition |
|---|---|
| Not Fit | Any entered dimension is `too_short` or `failed` |
| Cannot Assess | No failure, but an entered measurement is missing |
| Likely Long | No failure or missing data, but a length is `too_long` |
| Likely Fit | All entered measurements are within range |
 
If the available information is otherwise insufficient, the engine returns Cannot Assess.
 
---
 
## Data & Provenance
 
Measurements are stored in centimetres. Total garment length is recorded per product; inseam, waist and rise are recorded per size. Rise values are currently unavailable in the dataset.
 
| Table | Purpose |
|---|---|
| `brands` | Brand information |
| `products` | Jeans products |
| `product_sizes` | Sizes per product |
| `measurement_sets` | Size-level measurements |
| `measurement_provenance` | Sources for size-level measurements |
| `product_measurement_provenance` | Sources for product-level measurements |
 
**Data source:** [Deniverse](https://deniverse.co/)
 
I sincerely thank **Pragya Awasthi, founder of Deniverse**, for permitting the use of Deniverse product measurement data in this educational, non-commercial portfolio project. TALL-FIT is not affiliated with, sponsored by or endorsed by Deniverse. Product names and source data remain attributable to their original source.
 
---
 
## Project Structure
 
```text
TALL-FIT/
├── frontend/src/          # React application
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── app.test.ts   # API tests
│   │   ├── index.ts
│   │   ├── lib/          # Database connection
│   │   └── routes/       # API routes
│   └── sql/              # schema.sql, seed.sql
├── packages/fit-engine/   # Comparison logic, types and tests
├── .github/workflows/     # GitHub Actions CI workflow
├── package.json
└── README.md
```
 
---
 
## How to Run This Project
 
### Prerequisites
 
Node.js, npm, MySQL Server and Git.
 
### Setup
 
```bash
git clone https://github.com/jyothi-mandava22/tall-fit.git
cd tall-fit
npm ci
```
 
Create a MySQL database and set the connection environment variables read by `backend/src/lib/db.ts`. Then run:
 
```bash
npm run db:migrate
npm run db:seed
```
 
### Start the Application
 
```bash
npm run dev:backend     # Terminal 1: http://localhost:3000
npm run dev:frontend    # Terminal 2: http://localhost:5173
```
 
The backend allows `http://localhost:5173` by default. Set `CORS_ORIGIN` (comma-separated) to change this.
 
---
 
## API Overview
 
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Service health check |
| GET | `/api/brands` | List brands |
| GET | `/api/products` | List active products (`page`, `page_size` up to 100) |
| GET | `/api/products/:id` | Product details |
| GET | `/api/products/:id/sizes` | Sizes and measurements |
| POST | `/api/fit/compare` | Compare a size with preferences |
 
### Example Comparison Request
 
```json
{
  "product_size_id": "00000000-0000-0000-0000-000000000001",
  "preferences": {
    "inseam": { "min_cm": 84, "max_cm": 87, "default_applied": true },
    "totalLength": { "min_cm": 108, "max_cm": 112, "default_applied": false },
    "waist": null,
    "rise": null
  }
}
```
 
The response contains the product, its measurements, the verdict with per-dimension explanations, and a disclaimer. Errors return `400` (invalid request), `404` (size not found) or `500` (server error).
 
---
 
## Testing & CI
 
### Run Locally
 
```bash
npm test
npm run typecheck
npm run build
```
 
### Test Coverage
 
| Suite | Current Tests |
|---|---:|
| Fit Engine | 36 |
| Backend API | 3 |
| Frontend | No test files yet |
| Total implemented tests | 39 |
 
Backend API tests cover:
 
- Health endpoint response
- Unknown route handling
- Invalid fit comparison request validation
 
### Continuous Integration
 
GitHub Actions workflow: `.github/workflows/ci.yml`
 
The workflow runs on pushes and pull requests to `master` and performs:
 
1. Checkout repository
2. Setup Node.js 22
3. Install dependencies with `npm ci`
4. Build the fit engine package
5. Run all implemented tests
6. Typecheck the project
7. Generate the frontend production build
 
CI has been verified successfully on GitHub.
 
> The current tests cover the fit engine and selected backend API behavior. They do not verify the full frontend-to-backend-to-database flow end to end. The frontend test suite currently contains no tests.
 
---
 
## Limitations & Future Work
 
### Current Limitations
 
- The dataset is small and covers one brand.
- Rise data is unavailable, so rise-based comparisons cannot currently be assessed.
- Fabric stretch, body shape and wearing preference are not modelled.
- Frontend automated tests are not yet implemented.
- End-to-end testing with a live database is not established.
- CI validates tests, types and build; continuous deployment (CD) is not configured.
 
### Future Work
 
- Add more brands and verified waist and rise measurements.
- Add filtering, sorting and product comparison views.
- Add frontend and integration tests.
- Add saved measurement profiles.
- Configure automated deployment after selecting a production hosting and database environment.
 
---
 
## Author
 
**Mandava Jyothi Krishna**<br>
B.E., Computer Engineering — Stanley College of Engineering & Technology for Women, Hyderabad
 
[![Gmail](https://img.shields.io/badge/Gmail-mandavajyothikrishna%40gmail.com-D14836?logo=gmail&logoColor=white)](mailto:mandavajyothikrishna@gmail.com)
 
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Jyothi%20Krishna%20Mandava-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jyothi-krishna-mandava-216980291/)
 
---
 
## Disclaimer
 
TALL-FIT is an independent project for measurement comparison. It does not guarantee garment fit or data accuracy. Verify measurements with the brand or seller before buying.
 
