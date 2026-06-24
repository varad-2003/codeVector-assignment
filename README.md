# Product Browser Take-Home Project

A backend-first full-stack app with cursor-based product pagination designed to handle ~200,000 products with stable ordering and no duplicates.

## Architecture

- Backend: Node.js, Express, MongoDB Atlas, Mongoose
- Frontend: React, Vite, Tailwind CSS, Axios
- Pagination: Cursor-based (keyset) sorted by `updatedAt desc`, `_id desc`
- Deployment: Backend on Render, Frontend on Vercel, MongoDB Atlas for data

## Backend Structure

- `backend/server.js` - entrypoint for running Express
- `backend/src/app.js` - Express app configuration
- `backend/src/config/db.js` - MongoDB connection
- `backend/src/models/Product.js` - product schema + indexes
- `backend/src/controllers/productController.js` - API logic
- `backend/src/services/productService.js` - cursor pagination logic
- `backend/src/routes/productRoutes.js` - product route
- `backend/src/middlewares/errorHandler.js` - error handling
- `backend/src/scripts/seedProducts.js` - batch product seeding

## Frontend Structure

- `frontend/src/App.jsx` - main page and state handling
- `frontend/src/components` - reusable UI components
- `frontend/src/services/productService.js` - Axios API client
- `frontend/src/styles/index.css` - Tailwind theme styles

## Setup

### Backend

1. Copy `.env.example` to `.env`
2. Set `MONGODB_URI`
3. Run:
   ```bash
   cd backend
   npm install
   npm run seed
   npm run dev
   ```

### Frontend

1. Create `.env` in `frontend` if needed:
   ```bash
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
2. Run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API

### GET /api/products

Query params:

- `category` (optional): `electronics`, `fashion`, `books`, `home`, `sports`, `beauty`, `grocery`
- `cursor` (optional): base64 cursor token
- `limit` (optional): number of items, default 20, max 100

Response:

```json
{
  "products": [
    {
      "_id": "64c1e1a78f09a1a1c5f0a1d2",
      "name": "Smart Speaker 1",
      "category": "electronics",
      "price": 149.99,
      "createdAt": "2026-06-23T10:45:00.000Z",
      "updatedAt": "2026-06-23T10:45:00.000Z",
    }
  ],
  "nextCursor": "eyJ1cGRhdGVkQXQiOiIyMDI2LTA2LTIzVDEwOjQ1OjAwLjAwMFoiLCJfaWQiOiI2NGMxZTFhNzhmMDlhMWExYzVmMGExZDIifQ==",
  "hasMore": true
}
```

## Why cursor pagination?

Cursor pagination avoids the performance problems of `skip()` and offset queries on large collections. It ensures stable results when new products are inserted or updated and prevents duplicates or missing items during live data changes.

## MongoDB indexes

- `category + updatedAt + _id` supports category filters with descending stable pagination.
- `updatedAt + _id` supports global product listing when no category is selected.

## Deployment Guide

### MongoDB Atlas

1. Create a cluster in MongoDB Atlas.
2. Add allowed network access and create a database user.
3. Create a database user and copy the connection string.
4. Set `MONGODB_URI` in Render.

### Backend (Render)

1. Create a new Web Service.
2. Link your repo to the `backend` folder.
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables: `MONGODB_URI`, `PORT`, `NODE_ENV`

### Frontend (Vercel)

1. Create a new Vercel project from the `frontend` folder.
2. Set framework preset: Vite.
3. Add environment variable `VITE_API_BASE_URL` if backend is deployed.

## What AI helped with

- Project structure layout
- Cursor pagination implementation
- Boilerplate code generation

## What was manually verified

- Seeded and validated 200,000 generated products
- Verified cursor-based pagination behavior across pages
- Confirmed no duplicate products during pagination
- Tested category filtering and frontend integration
