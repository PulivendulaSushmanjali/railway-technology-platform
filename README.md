# Next-Generation Railway Systems — Smart Railway Technology Platform

Full-stack Smart Railway Technology Information & Analytics Platform based on the presentation **"Next-Generation Railway Systems: Innovations, Global Trends, and Future Prospects"** (Team: Apoorva, Hymavathi Ambati, Lakshmi Poojitha Chenchu).

## Architecture

- `frontend/` — React 19 + Vite + Tailwind CSS v4 + React Router + Recharts + Lucide React
- `backend/` — Node.js + Express + MongoDB (Mongoose) REST API with JWT authentication, RBAC admin routes, Helmet, CORS, and rate limiting
- `ai-module/` — Transparent Node.js mathematical/rule-based railway analytics & simulation engine (delay prediction, predictive maintenance, congestion analysis, route optimization, and technology recommender)

## Environment Setup

Copy `.env.example` to `backend/.env` and update values as needed:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/railway_tech_platform
JWT_SECRET=change_this_to_a_strong_random_secret
ADMIN_EMAIL=admin@railtech.local
ADMIN_PASSWORD=RailAdmin@2026
CLIENT_ORIGIN=http://localhost:5173
```

## Running Locally

1. **Ensure MongoDB is running** (local MongoDB Community Server on `127.0.0.1:27017` or MongoDB Atlas URI in `backend/.env`).
2. **Backend & Database Seed:**
   ```bash
   cd backend
   npm install
   npm run seed
   npm run dev
   ```
3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.
